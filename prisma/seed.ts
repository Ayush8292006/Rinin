import "dotenv/config";
import { prisma } from "../src/lib/prisma";
import bcrypt from "bcryptjs";

async function main() {
  console.log("Seeding Rinen Atelier database...");

  // 1. Admin User
  const passwordHash = await bcrypt.hash("RinenAdmin2026!", 12);
  await prisma.user.upsert({
    where: { email: "admin@rinen.in" },
    update: {},
    create: {
      email: "admin@rinen.in",
      name: "Rinen Atelier Admin",
      passwordHash,
      role: "ADMIN",
    },
  });

  // 2. Seven Pillars of Room Linen (Categories)
  const categoriesData = [
    {
      name: "Bedsheets",
      slug: "bedsheets",
      description:
        "Stonewashed 180 GSM pure flax flat and fitted sheets woven for year-round Indian climates.",
      image: "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80",
      sortOrder: 1,
    },
    {
      name: "Bath Linen",
      slug: "bath-linen",
      description:
        "High-absorbency waffle and huckaback linen bath towels, hand towels, and bath mats.",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=900&q=80",
      sortOrder: 2,
    },
    {
      name: "Duvets & Covers",
      slug: "duvets-covers",
      description:
        "Breathable flax duvet covers with concealed coconut-shell button closures and corner ties.",
      image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=900&q=80",
      sortOrder: 3,
    },
    {
      name: "Quilts & Dohars",
      slug: "quilts-dohars",
      description:
        "Hand-tufted linen-cotton quilts and three-layer summer dohars crafted for quiet rest.",
      image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
      sortOrder: 4,
    },
    {
      name: "Pillows & Shams",
      slug: "pillows-shams",
      description:
        "Envelope-closure linen pillowcases and flanged shams in earthy, garment-dyed tones.",
      image: "https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?auto=format&fit=crop&w=900&q=80",
      sortOrder: 5,
    },
    {
      name: "Cushions & Throws",
      slug: "cushions-throws",
      description:
        "Slub-textured accent cushion covers and fringed bed throws for living spaces and suites.",
      image: "https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&w=900&q=80",
      sortOrder: 6,
    },
    {
      name: "Room & Table Linen",
      slug: "room-table-linen",
      description:
        "Sheer linen drapery panels, table runners, and dining napkins for residences and hotels.",
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=900&q=80",
      sortOrder: 7,
    },
  ];

  const categories: Record<string, string> = {};
  for (const cat of categoriesData) {
    const created = await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
    categories[cat.slug] = created.id;
  }

  // 3. Products & Variants
  const productsData = [
    {
      name: "Jaipur Stonewashed Flat Sheet",
      slug: "jaipur-stonewashed-flat-sheet",
      categoryId: categories["bedsheets"],
      description:
        "Woven from long-staple European flax and enzyme-washed in small batches for an effortless, lived-in drape from the very first night.",
      specsJson: JSON.stringify({
        weave: "Plain Weave, Enzyme Stonewashed",
        origin: "Woven & Finished in India",
        dimensions: "King: 108 x 108 in | Queen: 90 x 108 in",
      }),
      careInstructions:
        "Machine wash cold on gentle cycle. Mild liquid detergent. Line dry in shade.",
      fabricType: "100% Pure European Flax",
      threadCount: 165,
      gsm: 180,
      featured: true,
      imagesJson: JSON.stringify(["/images/cat-bedsheets.svg"]),
      variants: [
        {
          sku: "RN-BS-IVR-Q",
          name: "Queen / Raw Ivory",
          size: "Queen",
          color: "Raw Ivory",
          packSize: "Single",
          priceInr: 4850,
          compareAtInr: 5400,
          stock: 24,
        },
        {
          sku: "RN-BS-TER-K",
          name: "King / Terracotta",
          size: "King",
          color: "Terracotta",
          packSize: "Single",
          priceInr: 5650,
          compareAtInr: 6200,
          stock: 18,
        },
        {
          sku: "RN-BS-SND-K",
          name: "King / Warm Sand",
          size: "King",
          color: "Warm Sand",
          packSize: "Single",
          priceInr: 5650,
          stock: 12,
        },
      ],
    },
    {
      name: "Waffle Weave Bath Towel",
      slug: "waffle-weave-bath-towel",
      categoryId: categories["bath-linen"],
      description:
        "Honeycomb waffle structure that absorbs moisture rapidly and dries in half the time of conventional terry cotton.",
      specsJson: JSON.stringify({
        weave: "Deep Honeycomb Waffle",
        loop: "Hanging cotton-twill loop",
        dimensions: "75 x 150 cm",
      }),
      careInstructions: "Wash warm, tumble dry low. Do not use fabric softeners.",
      fabricType: "100% Flax Linen",
      gsm: 260,
      featured: true,
      imagesJson: JSON.stringify(["/images/cat-bath.svg"]),
      variants: [
        {
          sku: "RN-BT-SND-1",
          name: "Bath Sheet / Warm Sand",
          size: "75 x 150 cm",
          color: "Warm Sand",
          packSize: "Single",
          priceInr: 2250,
          stock: 32,
        },
        {
          sku: "RN-BT-ESP-2",
          name: "Bath Sheet / Espresso (Pack of 2)",
          size: "75 x 150 cm",
          color: "Espresso",
          packSize: "Pack of 2",
          priceInr: 4200,
          compareAtInr: 4500,
          stock: 14,
        },
      ],
    },
    {
      name: "Atelier Duvet Cover",
      slug: "atelier-duvet-cover",
      categoryId: categories["duvets-covers"],
      description:
        "Breathable flax duvet cover finished with concealed coconut-shell buttons and interior corner ties to keep your insert anchored.",
      specsJson: JSON.stringify({
        closure: "Concealed Coconut-Shell Buttons",
        ties: "8 Interior Corner & Side Ties",
      }),
      careInstructions: "Machine wash cold, gentle cycle. Warm iron if desired.",
      fabricType: "100% Pure Flax Linen",
      threadCount: 165,
      gsm: 185,
      featured: true,
      imagesJson: JSON.stringify(["/images/cat-duvets.svg"]),
      variants: [
        {
          sku: "RN-DV-IVR-K",
          name: "King / Raw Ivory",
          size: "King (100 x 90 in)",
          color: "Raw Ivory",
          packSize: "Single",
          priceInr: 7950,
          stock: 15,
        },
        {
          sku: "RN-DV-TER-Q",
          name: "Queen / Terracotta",
          size: "Queen (90 x 90 in)",
          color: "Terracotta",
          packSize: "Single",
          priceInr: 7250,
          stock: 10,
        },
      ],
    },
    {
      name: "Hand-Tufted Linen Quilt",
      slug: "hand-tufted-linen-quilt",
      categoryId: categories["quilts-dohars"],
      description:
        "Pure flax outer shell filled with carded organic cotton batting and hand-tacked by Jaipur artisans.",
      specsJson: JSON.stringify({
        filling: "100% Carded Cotton Batting",
        weight: "All-season medium weight",
      }),
      careInstructions: "Dry clean recommended, or gentle cold machine wash.",
      fabricType: "Flax Linen Shell / Cotton Fill",
      gsm: 320,
      featured: true,
      imagesJson: JSON.stringify(["/images/cat-quilts.svg"]),
      variants: [
        {
          sku: "RN-QL-SND-K",
          name: "King / Warm Sand",
          size: "King (108 x 90 in)",
          color: "Warm Sand",
          packSize: "Single",
          priceInr: 9800,
          stock: 8,
        },
      ],
    },
    {
      name: "Flanged Linen Pillowcase Pair",
      slug: "flanged-linen-pillowcase-pair",
      categoryId: categories["pillows-shams"],
      description:
        "Generously proportioned pillowcases with a 5 cm tailored flange and deep envelope closure.",
      specsJson: JSON.stringify({
        flange: "5 cm Tailored Border",
        closure: "Deep Envelope",
      }),
      careInstructions: "Machine wash cold. Tumble dry low.",
      fabricType: "100% Pure Flax Linen",
      gsm: 180,
      featured: false,
      imagesJson: JSON.stringify(["/images/cat-pillows.svg"]),
      variants: [
        {
          sku: "RN-PL-IVR-2",
          name: "Standard / Raw Ivory (Pair)",
          size: "20 x 30 in",
          color: "Raw Ivory",
          packSize: "Pair",
          priceInr: 2150,
          stock: 40,
        },
        {
          sku: "RN-PL-TER-2",
          name: "Standard / Terracotta (Pair)",
          size: "20 x 30 in",
          color: "Terracotta",
          packSize: "Pair",
          priceInr: 2150,
          stock: 28,
        },
      ],
    },
    {
      name: "Slub Linen Cushion Cover",
      slug: "slub-linen-cushion-cover",
      categoryId: categories["cushions-throws"],
      description:
        "Heavyweight 280 GSM slubbed linen cushion cover with concealed brass zipper.",
      specsJson: JSON.stringify({
        zipper: "Concealed Antique Brass",
        insert: "Cover only (fits 18 x 18 in)",
      }),
      careInstructions: "Cold gentle wash, dry flat.",
      fabricType: "Heavyweight Slub Linen",
      gsm: 280,
      featured: false,
      imagesJson: JSON.stringify(["/images/cat-cushions.svg"]),
      variants: [
        {
          sku: "RN-CS-ESP-18",
          name: "18x18 in / Espresso",
          size: "18 x 18 in",
          color: "Espresso",
          packSize: "Single",
          priceInr: 1450,
          stock: 35,
        },
      ],
    },
    {
      name: "Atelier Linen Table Runner",
      slug: "atelier-linen-table-runner",
      categoryId: categories["room-table-linen"],
      description:
        "Mitred-corner dining runner in 210 GSM washed flax, suited for residential dining and boutique hospitality.",
      specsJson: JSON.stringify({
        hem: "3 cm Mitred Hem",
        dimensions: "18 x 96 in",
      }),
      careInstructions: "Machine wash warm, steam press while damp.",
      fabricType: "100% Pure Flax Linen",
      gsm: 210,
      featured: false,
      imagesJson: JSON.stringify(["/images/cat-table.svg"]),
      variants: [
        {
          sku: "RN-TB-SND-96",
          name: "96 in / Warm Sand",
          size: "18 x 96 in",
          color: "Warm Sand",
          packSize: "Single",
          priceInr: 2650,
          stock: 20,
        },
      ],
    },
  ];

  for (const p of productsData) {
    const { variants, ...productFields } = p;
    const existing = await prisma.product.findUnique({
      where: { slug: p.slug },
    });
    if (!existing) {
      await prisma.product.create({
        data: {
          ...productFields,
          variants: { create: variants },
        },
      });
    } else {
      await prisma.product.update({
        where: { id: existing.id },
        data: {
          imagesJson: JSON.stringify([
            categoriesData.find((c) => categories[c.slug] === p.categoryId)
              ?.image ||
              "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&w=900&q=80",
          ]),
        },
      });
    }
  }

  // 4. Sample Customer & Orders (for Sales Dashboard & Order Tracking)
  const existingOrders = await prisma.order.count();
  if (existingOrders === 0) {
    const customer = await prisma.customer.create({
      data: {
        name: "Ananya Sharma (Sample)",
        email: "ananya.sample@rinen.in",
        phone: "9876543210",
        address: "14 Pali Hill, Bandra West",
        city: "Mumbai",
        state: "Maharashtra",
        pincode: "400050",
      },
    });

    const sheetProduct = await prisma.product.findUnique({
      where: { slug: "jaipur-stonewashed-flat-sheet" },
      include: { variants: true },
    });

    if (sheetProduct && sheetProduct.variants[0]) {
      const v = sheetProduct.variants[0];
      await prisma.order.create({
        data: {
          orderNumber: "RN-2026-1001",
          customerId: customer.id,
          status: "DELIVERED",
          paymentStatus: "PAID",
          subtotalInr: v.priceInr,
          shippingInr: 0,
          totalInr: v.priceInr,
          razorpayOrderId: "order_sample_1001",
          razorpayPaymentId: "pay_sample_1001",
          shippingAddressJson: JSON.stringify({
            name: customer.name,
            phone: customer.phone,
            address: customer.address,
            city: customer.city,
            state: customer.state,
            pincode: customer.pincode,
          }),
          items: {
            create: {
              productId: sheetProduct.id,
              variantId: v.id,
              productName: sheetProduct.name,
              variantName: v.name,
              sku: v.sku,
              quantity: 1,
              unitPriceInr: v.priceInr,
              totalInr: v.priceInr,
            },
          },
        },
      });
    }

    await prisma.enquiry.create({
      data: {
        type: "BULK",
        name: "Vikramaditya Singh (Sample)",
        email: "procurement@heritage-stay-sample.in",
        phone: "9829012345",
        businessType: "Boutique Hotel",
        productInterest: "Bedsheets & Bath Linen",
        quantity: "40 Rooms",
        deliveryCity: "Udaipur",
        message: "Looking for 180 GSM ivory sheets and waffle bath towels for Q1.",
        status: "NEW",
      },
    });
  }

  console.log("Seeding complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
