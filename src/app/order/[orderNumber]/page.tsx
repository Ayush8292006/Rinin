import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { prisma } from "@/lib/prisma";

export default async function OrderConfirmationPage({
  params,
}: {
  params: Promise<{ orderNumber: string }>;
}) {
  const { orderNumber } = await params;
  const order = await prisma.order.findUnique({
    where: { orderNumber },
    include: { items: true, customer: true },
  });

  if (!order) notFound();

  return (
    <div className="pt-28 sm:pt-36 pb-24 px-5 sm:px-8 max-w-3xl mx-auto">
      <div className="panel-rounded bg-sand-light/60 border border-espresso/10 p-8 sm:p-10 space-y-6">
        <div className="flex items-center gap-3 text-terracotta">
          <CheckCircle2 className="w-7 h-7" />
          <p className="text-xs uppercase tracking-[0.2em]">
            Order {order.paymentStatus === "PAID" ? "Confirmed" : "Recorded"}
          </p>
        </div>

        <h1 className="font-serif text-3xl sm:text-5xl text-espresso">
          Thank you, {order.customer.name.split(" ")[0]}.
        </h1>
        <p className="text-sm text-espresso/75">
          Order Number:{" "}
          <strong className="font-mono text-espresso">
            {order.orderNumber}
          </strong>{" "}
          · Status: <strong className="text-espresso">{order.status}</strong>
        </p>

        <div className="border-t border-espresso/10 pt-5 space-y-3">
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>
                {item.productName} ({item.variantName}) × {item.quantity}
              </span>
              <span className="tabular-nums">
                ₹{item.totalInr.toLocaleString("en-IN")}
              </span>
            </div>
          ))}
          <div className="flex justify-between font-medium pt-3 border-t border-espresso/10">
            <span>Total Paid</span>
            <span className="tabular-nums">
              ₹{order.totalInr.toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        {order.awbCode && (
          <div className="p-4 rounded-2xl bg-ivory border border-gold/40 text-sm">
            <p>
              Courier: <strong>{order.courierName}</strong> · AWB:{" "}
              <strong className="font-mono">{order.awbCode}</strong>
            </p>
          </div>
        )}

        <div className="pt-2 flex flex-wrap gap-3">
          <Link
            href="/shop"
            className="px-6 py-3 rounded-full bg-terracotta text-ivory text-xs uppercase tracking-[0.16em]"
          >
            Continue Shopping
          </Link>
          <Link
            href="/track-order"
            className="px-6 py-3 rounded-full border border-espresso/25 text-espresso text-xs uppercase tracking-[0.16em]"
          >
            Track Order
          </Link>
        </div>
      </div>
    </div>
  );
}
