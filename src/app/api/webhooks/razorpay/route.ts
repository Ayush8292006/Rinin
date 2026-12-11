import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { verifyRazorpayWebhookSignature } from "@/lib/razorpay";

export async function POST(req: NextRequest) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature") || "";

    if (!verifyRazorpayWebhookSignature(rawBody, signature)) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
    }

    const event = JSON.parse(rawBody);
    const eventType = event?.event as string | undefined;
    const paymentEntity = event?.payload?.payment?.entity;
    const orderEntity = event?.payload?.order?.entity;
    const refundEntity = event?.payload?.refund?.entity;

    const razorpayOrderId =
      paymentEntity?.order_id || orderEntity?.id || undefined;

    if (
      (eventType === "payment.captured" || eventType === "order.paid") &&
      razorpayOrderId
    ) {
      const order = await prisma.order.findFirst({
        where: { razorpayOrderId },
      });
      if (order && order.paymentStatus !== "PAID") {
        await prisma.order.update({
          where: { id: order.id },
          data: {
            paymentStatus: "PAID",
            status: "CONFIRMED",
            razorpayPaymentId: paymentEntity?.id || order.razorpayPaymentId,
          },
        });
      }
    } else if (eventType === "payment.failed" && razorpayOrderId) {
      await prisma.order.updateMany({
        where: { razorpayOrderId, paymentStatus: "PENDING" },
        data: { paymentStatus: "FAILED" },
      });
    } else if (eventType === "refund.processed" && refundEntity?.id) {
      await prisma.refund.updateMany({
        where: { razorpayRefundId: refundEntity.id },
        data: { status: "PROCESSED" },
      });
    }

    return NextResponse.json({ received: true });
  } catch {
    return NextResponse.json(
      { error: "Webhook processing error" },
      { status: 400 }
    );
  }
}
