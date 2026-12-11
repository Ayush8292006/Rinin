import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const orderNumber = (req.nextUrl.searchParams.get("orderNumber") || "").trim();
  const contact = (req.nextUrl.searchParams.get("contact") || "").trim();

  if (!orderNumber || !contact) {
    return NextResponse.json(
      { error: "Order number and phone/email are required." },
      { status: 400 }
    );
  }

  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: {
      customer: true,
      items: true,
    },
  });

  if (
    !order ||
    (order.customer.email.toLowerCase() !== contact.toLowerCase() &&
      order.customer.phone !== contact)
  ) {
    return NextResponse.json(
      { error: "No matching order found for those details." },
      { status: 404 }
    );
  }

  return NextResponse.json({
    orderNumber: order.orderNumber,
    status: order.status,
    paymentStatus: order.paymentStatus,
    totalInr: order.totalInr,
    awbCode: order.awbCode,
    courierName: order.courierName,
    trackingUrl: order.trackingUrl,
    createdAt: order.createdAt,
    items: order.items,
  });
}
