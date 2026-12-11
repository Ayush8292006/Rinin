import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [products, categories] = await Promise.all([
    prisma.product.findMany({
      include: { category: true, variants: true },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
  ]);

  return NextResponse.json({ products, categories });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const {
      name,
      categoryId,
      description,
      fabricType,
      gsm,
      imageUrl,
      sku,
      variantName,
      size,
      color,
      priceInr,
      stock,
    } = await req.json();

    if (!name || !categoryId || !sku || !priceInr) {
      return NextResponse.json(
        { error: "Name, category, SKU, and price are required." },
        { status: 400 }
      );
    }

    const slug =
      name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "") +
      "-" +
      Date.now().toString().slice(-4);

    const product = await prisma.product.create({
      data: {
        name,
        slug,
        categoryId,
        description: description || "Pure Indian flax linen crafted in small batches.",
        fabricType: fabricType || "100% Pure Flax Linen",
        gsm: gsm ? Number(gsm) : 180,
        featured: true,
        published: true,
        imagesJson: JSON.stringify([
          imageUrl ||
            "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80",
        ]),
        variants: {
          create: {
            sku,
            name: variantName || `${size || "Standard"} / ${color || "Natural"}`,
            size: size || "Standard",
            color: color || "Natural",
            packSize: "Single",
            priceInr: Number(priceInr),
            stock: Number(stock || 10),
          },
        },
      },
      include: { category: true, variants: true },
    });

    return NextResponse.json({ product });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create product" },
      { status: 400 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { variantId, stockDelta, published, productId } = await req.json();

  if (variantId && typeof stockDelta === "number") {
    const updated = await prisma.$transaction(async (tx) => {
      const v = await tx.productVariant.update({
        where: { id: variantId },
        data: { stock: { increment: stockDelta } },
      });
      await tx.stockAdjustment.create({
        data: {
          variantId,
          delta: stockDelta,
          reason: "Manual admin adjustment",
          createdBy: session.email,
        },
      });
      return v;
    });
    return NextResponse.json({ variant: updated });
  }

  if (productId && typeof published === "boolean") {
    const updated = await prisma.product.update({
      where: { id: productId },
      data: { published },
    });
    return NextResponse.json({ product: updated });
  }

  return NextResponse.json({ error: "Invalid request" }, { status: 400 });
}
