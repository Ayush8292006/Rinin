import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { verifyRazorpaySignature } from "@/lib/razorpay";

const VerifySchema = z.object({
  orderNumber: z.string().min(1),
  razorpayOrderId: z.string().min(1),
  razorpayPaymentId: z.string().min(1),
  razorpaySignature: z.string().min(1),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = VerifySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid payment verification payload" },
        { status: 400 }
      );
    }

    const { orderNumber, razorpayOrderId, razorpayPaymentId, razorpaySignature } =
      parsed.data;

    const isValid = verifyRazorpaySignature({
      razorpayOrderId,
      razorpayPaymentId,
      razorpaySignature,
    });

    if (!isValid) {
      return NextResponse.json(
        { error: "Payment signature verification failed" },
        { status: 400 }
      );
    }

    // Atomic transaction: mark paid + decrement stock
    const updatedOrder = await prisma.$transaction(async (tx) => {
      const order = await tx.order.findUnique({
        where: { orderNumber },
        include: { items: true },
      });

      if (!order) throw new Error("Order not found");
      if (order.paymentStatus === "PAID") return order; // Idempotent

      for (const item of order.items) {
        const res = await tx.productVariant.updateMany({
          where: {
            id: item.variantId,
            stock: { gte: item.quantity },
          },
          data: { stock: { decrement: item.quantity } },
        });
        if (res.count === 0) {
          throw new Error(`Insufficient stock for ${item.productName}`);
        }
        await tx.stockAdjustment.create({
          data: {
            variantId: item.variantId,
            delta: -item.quantity,
            reason: `Order ${order.orderNumber} paid`,
            createdBy: "checkout",
          },
        });
      }

      return tx.order.update({
        where: { id: order.id },
        data: {
          status: "CONFIRMED",
          paymentStatus: "PAID",
          razorpayPaymentId,
        },
      });
    });

    return NextResponse.json({
      success: true,
      orderNumber: updatedOrder.orderNumber,
      status: updatedOrder.status,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Payment verification failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
