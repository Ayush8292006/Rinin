import { prisma } from "@/lib/prisma";

export interface SalesSummary {
  totalRevenueInr: number;
  orderCounts: {
    total: number;
    paid: number;
    pending: number;
    cancelled: number;
    refunded: number;
  };
  averageOrderValueInr: number;
  refundsTotalInr: number;
  newCustomers: number;
  repeatCustomers: number;
  topProducts: { productName: string; unitsSold: number; revenueInr: number }[];
  dailySeries: { date: string; revenueInr: number; orders: number }[];
}

export async function getSalesSummary(
  startDate?: Date,
  endDate?: Date
): Promise<SalesSummary> {
  const dateFilter =
    startDate || endDate
      ? {
          createdAt: {
            ...(startDate ? { gte: startDate } : {}),
            ...(endDate ? { lte: endDate } : {}),
          },
        }
      : {};

  const [orders, refunds] = await Promise.all([
    prisma.order.findMany({
      where: dateFilter,
      include: { items: true },
      orderBy: { createdAt: "asc" },
    }),
    prisma.refund.findMany({
      where: dateFilter,
    }),
  ]);

  let totalRevenueInr = 0;
  let paidCount = 0;
  let pendingCount = 0;
  let cancelledCount = 0;
  let refundedCount = 0;

  const productMap = new Map<
    string,
    { productName: string; unitsSold: number; revenueInr: number }
  >();
  const dayMap = new Map<string, { revenueInr: number; orders: number }>();
  const customerOrderCount = new Map<string, number>();

  for (const o of orders) {
    customerOrderCount.set(
      o.customerId,
      (customerOrderCount.get(o.customerId) || 0) + 1
    );

    if (o.paymentStatus === "PAID") {
      paidCount++;
      totalRevenueInr += o.totalInr;

      const dayKey = o.createdAt.toISOString().slice(0, 10);
      const existingDay = dayMap.get(dayKey) || { revenueInr: 0, orders: 0 };
      existingDay.revenueInr += o.totalInr;
      existingDay.orders += 1;
      dayMap.set(dayKey, existingDay);

      for (const item of o.items) {
        const cur = productMap.get(item.productName) || {
          productName: item.productName,
          unitsSold: 0,
          revenueInr: 0,
        };
        cur.unitsSold += item.quantity;
        cur.revenueInr += item.totalInr;
        productMap.set(item.productName, cur);
      }
    } else if (o.status === "CANCELLED") {
      cancelledCount++;
    } else if (
      o.paymentStatus === "REFUNDED" ||
      o.paymentStatus === "PARTIALLY_REFUNDED"
    ) {
      refundedCount++;
    } else {
      pendingCount++;
    }
  }

  let newCustomers = 0;
  let repeatCustomers = 0;
  for (const count of customerOrderCount.values()) {
    if (count > 1) repeatCustomers++;
    else newCustomers++;
  }

  const refundsTotalInr = refunds.reduce((s, r) => s + r.amountInr, 0);
  const averageOrderValueInr =
    paidCount > 0 ? Math.round(totalRevenueInr / paidCount) : 0;

  const topProducts = Array.from(productMap.values())
    .sort((a, b) => b.revenueInr - a.revenueInr)
    .slice(0, 5);

  const dailySeries = Array.from(dayMap.entries()).map(([date, val]) => ({
    date,
    ...val,
  }));

  return {
    totalRevenueInr,
    orderCounts: {
      total: orders.length,
      paid: paidCount,
      pending: pendingCount,
      cancelled: cancelledCount,
      refunded: refundedCount,
    },
    averageOrderValueInr,
    refundsTotalInr,
    newCustomers,
    repeatCustomers,
    topProducts,
    dailySeries,
  };
}
