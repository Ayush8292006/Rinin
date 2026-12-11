import { siteConfig } from "@/data/site";

export interface PricedLineItem {
  variantId: string;
  quantity: number;
  unitPriceInr: number;
  stock: number;
}

export function calculateOrderTotals(items: PricedLineItem[]) {
  if (items.length === 0) {
    throw new Error("Cart is empty");
  }
  let subtotalInr = 0;
  for (const item of items) {
    if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
      throw new Error("Invalid item quantity");
    }
    if (item.quantity > item.stock) {
      throw new Error("Insufficient stock for one or more items");
    }
    subtotalInr += item.unitPriceInr * item.quantity;
  }

  const shippingInr =
    subtotalInr >= siteConfig.freeShippingThresholdInr
      ? 0
      : siteConfig.flatShippingInr;
  const totalInr = subtotalInr + shippingInr;

  return { subtotalInr, shippingInr, totalInr };
}
