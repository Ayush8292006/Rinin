import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getSalesSummary } from "@/lib/analytics";

export async function GET(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const fromParam = req.nextUrl.searchParams.get("from");
  const toParam = req.nextUrl.searchParams.get("to");
  const format = req.nextUrl.searchParams.get("format");

  const startDate = fromParam ? new Date(fromParam) : undefined;
  const endDate = toParam ? new Date(`${toParam}T23:59:59.999Z`) : undefined;

  const summary = await getSalesSummary(startDate, endDate);

  if (format === "csv") {
    const lines = [
      "Date,Orders,Revenue (INR)",
      ...summary.dailySeries.map(
        (d) => `${d.date},${d.orders},${d.revenueInr}`
      ),
    ];
    return new NextResponse(lines.join("\n"), {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": 'attachment; filename="rinen-sales-report.csv"',
      },
    });
  }

  return NextResponse.json(summary);
}
