import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/auth";

const EnquirySchema = z.object({
  type: z.enum(["CONTACT", "BULK"]).default("CONTACT"),
  name: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(8).max(20),
  businessType: z.string().optional(),
  productInterest: z.string().optional(),
  quantity: z.string().optional(),
  deliveryCity: z.string().optional(),
  message: z.string().min(5).max(2000),
  website: z.string().optional(), // honeypot
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = EnquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please complete all required fields." },
        { status: 400 }
      );
    }

    // Honeypot spam check
    if (parsed.data.website) {
      return NextResponse.json({ success: true });
    }

    const { website: _, ...fields } = parsed.data;
    const enquiry = await prisma.enquiry.create({ data: fields });

    return NextResponse.json({ success: true, id: enquiry.id });
  } catch {
    return NextResponse.json(
      { error: "Failed to submit enquiry" },
      { status: 500 }
    );
  }
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const enquiries = await prisma.enquiry.findMany({
    orderBy: { createdAt: "desc" },
    take: 100,
  });
  return NextResponse.json({ enquiries });
}

export async function PATCH(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id, status } = await req.json();
  const updated = await prisma.enquiry.update({
    where: { id },
    data: { status },
  });
  return NextResponse.json({ enquiry: updated });
}
