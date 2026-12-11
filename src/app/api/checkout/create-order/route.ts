import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { calculateOrderTotals } from "@/lib/pricing";
import { createRazorpayOrder } from "@/lib/razorpay";

const CreateOrderSchema = z.object({
  customer: z.object({
    name: z.string().trim().min(2, "Name must be at least 2 characters").max(100),
    email: z.string().trim().email("Enter a valid email address"),
    phone: z.string().trim().min(10, "Phone must be at least 10 digits").max(15),
    address: z.string().trim().min(3, "Address is required").max(300),
    city: z.string().trim().min(2, "City is required").max(80),
    state: z.string().trim().min(2, "State is required").max(80),
    pincode: z.string().trim().regex(/^\d{6}$/, "Valid 6-digit PIN required"),
  }),
  items: z
    .array(
      z.object({
        variantId: z.string().min(1),
        quantity: z.number().int().positive(),
      })
    )
    .min(1),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = CreateOrderSchema.safeParse(body);
    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        {
          error: firstIssue
            ? `${firstIssue.path.join(".")}: ${firstIssue.message}`
            : "Invalid checkout details",
        },
        { status: 400 }
      );
    }

    const { customer: custInput, items: requestedItems } = parsed.data;

    // Fetch authoritative prices & stock from DB
    const variantIds = requestedItems.map((i) => i.variantId);
    const dbVariants = await prisma.productVariant.findMany({
      where: { id: { in: variantIds } },
      include: { product: true },
    });

    if (dbVariants.length !== variantIds.length) {
      return NextResponse.json(
        { error: "One or more selected variants were not found." },
        { status: 400 }
      );
    }

    const pricedItems = requestedItems.map((reqItem) => {
      const v = dbVariants.find((dv) => dv.id === reqItem.variantId)!;
      return {
        variantId: v.id,
        productId: v.productId,
        productName: v.product.name,
        variantName: v.name,
        sku: v.sku,
        quantity: reqItem.quantity,
        unitPriceInr: v.priceInr,
        stock: v.stock,
      };
    });

    const totals = calculateOrderTotals(pricedItems);

    const orderNumber = `RN-${new Date().getFullYear()}-${Math.floor(
      10000 + Math.random() * 90000
    )}`;

    const razorpayOrder = await createRazorpayOrder({
      amountInr: totals.totalInr,
      receipt: orderNumber,
      notes: { customerEmail: custInput.email },
    });

    const customer = await prisma.customer.create({
      data: {
        name: custInput.name,
        email: custInput.email,
        phone: custInput.phone,
        address: custInput.address,
        city: custInput.city,
        state: custInput.state,
        pincode: custInput.pincode,
      },
    });

    const order = await prisma.order.create({
      data: {
        orderNumber,
        customerId: customer.id,
        status: "PENDING",
        paymentStatus: "PENDING",
        subtotalInr: totals.subtotalInr,
        shippingInr: totals.shippingInr,
        totalInr: totals.totalInr,
        razorpayOrderId: razorpayOrder.id,
        shippingAddressJson: JSON.stringify(custInput),
        items: {
          create: pricedItems.map((pi) => ({
            productId: pi.productId,
            variantId: pi.variantId,
            productName: pi.productName,
            variantName: pi.variantName,
            sku: pi.sku,
            quantity: pi.quantity,
            unitPriceInr: pi.unitPriceInr,
            totalInr: pi.unitPriceInr * pi.quantity,
          })),
        },
      },
    });

    return NextResponse.json({
      orderId: order.id,
      orderNumber: order.orderNumber,
      razorpayOrderId: razorpayOrder.id,
      amountInr: totals.totalInr,
      amountPaise: totals.totalInr * 100,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "",
      mocked: Boolean(razorpayOrder.mocked),
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Failed to create order";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
