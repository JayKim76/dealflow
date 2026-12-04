import { NextResponse } from "next/server";
import { createDeal, listDeals } from "@/lib/store";

export async function GET() {
  const deals = await listDeals();
  return NextResponse.json({ deals });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body?.title || !body?.clientName || !Array.isArray(body?.options)) {
      return NextResponse.json(
        { error: "필수 항목(제목, 고객사명, 견적 옵션)이 누락되었습니다." },
        { status: 400 }
      );
    }

    const deal = await createDeal({
      title: String(body.title),
      clientName: String(body.clientName),
      clientEmail: body.clientEmail ? String(body.clientEmail) : undefined,
      senderName: body.senderName ? String(body.senderName) : undefined,
      summary: String(body.summary || ""),
      timeline: String(body.timeline || "협의 후 확정"),
      options: body.options,
    });

    return NextResponse.json({ deal }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "생성 실패" },
      { status: 500 }
    );
  }
}
