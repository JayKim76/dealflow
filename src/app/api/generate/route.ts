import { NextResponse } from "next/server";
import { generateProposal } from "@/lib/ai-generator";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const prompt = String(body?.prompt || "").trim();
    const clientName = String(body?.clientName || "고객사").trim();

    if (!prompt) {
      return NextResponse.json(
        { error: "요구사항이나 미팅 메모를 입력해 주세요." },
        { status: 400 }
      );
    }

    const proposal = await generateProposal(prompt, clientName);
    return NextResponse.json(proposal);
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "AI 생성 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
