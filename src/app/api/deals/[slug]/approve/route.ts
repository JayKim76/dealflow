import { NextResponse } from "next/server";
import { approveDeal } from "@/lib/store";

export async function POST(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const body = await req.json();

  const selectedOptionId = String(body?.selectedOptionId || "").trim();
  const approvedBy = String(body?.approvedBy || "").trim();
  const signatureDataUrl = String(body?.signatureDataUrl || "").trim();

  if (!selectedOptionId || !approvedBy || !signatureDataUrl) {
    return NextResponse.json(
      { error: "옵션 선택, 승인자 성함, 서명이 모두 필요합니다." },
      { status: 400 }
    );
  }

  const deal = await approveDeal(slug, {
    selectedOptionId,
    approvedBy,
    signatureDataUrl,
  });

  if (!deal) {
    return NextResponse.json({ error: "견적서를 찾을 수 없습니다." }, { status: 404 });
  }

  return NextResponse.json({ deal });
}
