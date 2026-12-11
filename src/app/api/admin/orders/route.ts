import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";
import { createShiprocketOrder } from "@/lib/shiprocket";
import { initiateRazorpayRefund } from "@/lib/razorpay";

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const q = (req.nextUrl.searchParams.get("q") || "").trim();
  const status = req.nextUrl.searchParams.get("status") || "";

  const orders = await prisma.order.findMany({
    where: {
      ...(status ? { status } : {}),
      ...(q
        ? {
            OR: [
              { orderNumber: { contains: q } },
              { customer: { name: { contains: q } } },
              { customer: { email: { contains: q } } },
            ],
          }
        : {}),
    },
    include: {
      customer: true,
      items: true,
      refunds: true,
    },
    orderBy: { createdAt: "desc" },
    take: 100,
  });

  return NextResponse.json({ orders });
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { orderId, action, reason, amountInr } = await req.json();
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { customer: true, items: true },
    });
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    if (action === "SEND_TO_SHIPROCKET") {
      const addr = JSON.parse(order.shippingAddressJson || "{}") as Record<
        string,
        string
      >;
      const sr = await createShiprocketOrder({
        orderNumber: order.orderNumber,
        createdAt: order.createdAt,
        customerName: addr.name || order.customer.name,
        customerEmail: addr.email || order.customer.email,
        customerPhone: addr.phone || order.customer.phone,
        address: addr.address || order.customer.address,
        city: addr.city || order.customer.city,
        state: addr.state || order.customer.state,
        pincode: addr.pincode || order.customer.pincode,
        subtotalInr: order.subtotalInr,
        items: order.items.map((i) => ({
          name: i.productName,
          sku: i.sku,
          units: i.quantity,
          selling_price: i.unitPriceInr,
        })),
      });

      const updated = await prisma.order.update({
        where: { id: order.id },
        data: {
          status: "SHIPPED",
          shiprocketOrderId: sr.shiprocketOrderId,
          shiprocketShipmentId: sr.shiprocketShipmentId,
          awbCode: sr.awbCode,
          courierName: sr.courierName,
          trackingUrl: sr.trackingUrl,
        },
      });
      return NextResponse.json({ order: updated });
    }

    if (action === "CANCEL_AND_REFUND") {
      const refundAmount = amountInr ? Number(amountInr) : order.totalInr;
      let razorpayRefundId: string | null = null;
      if (order.paymentStatus === "PAID" && order.razorpayPaymentId) {
        const rf = await initiateRazorpayRefund({
          paymentId: order.razorpayPaymentId,
          amountInr: refundAmount,
          notes: { reason: reason || "Admin cancellation" },
        });
        razorpayRefundId = rf.id;
      }

      const updated = await prisma.$transaction(async (tx) => {
        // Restore stock if order was paid/confirmed
        if (order.paymentStatus === "PAID") {
          for (const item of order.items) {
            await tx.productVariant.update({
              where: { id: item.variantId },
              data: { stock: { increment: item.quantity } },
            });
            await tx.stockAdjustment.create({
              data: {
                variantId: item.variantId,
                delta: item.quantity,
                reason: `Cancelled order ${order.orderNumber}`,
                createdBy: session.email,
              },
            });
          }
          await tx.refund.create({
            data: {
              orderId: order.id,
              razorpayRefundId,
              amountInr: refundAmount,
              reason: reason || "Admin cancellation",
              status: "PROCESSED",
            },
          });
        }

        return tx.order.update({
          where: { id: order.id },
          data: {
            status: "CANCELLED",
            paymentStatus:
              order.paymentStatus === "PAID"
                ? refundAmount < order.totalInr
                  ? "PARTIALLY_REFUNDED"
                  : "REFUNDED"
                : order.paymentStatus,
          },
        });
      });

      return NextResponse.json({ order: updated });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Order update failed" },
      { status: 400 }
    );
  }
}
