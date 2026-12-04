import { NextResponse } from "next/server";
import { getDealBySlug, recordDealView } from "@/lib/store";

export async function GET(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const { searchParams } = new URL(req.url);
  const track = searchParams.get("track") === "1";

  const deal = track ? await recordDealView(slug) : await getDealBySlug(slug);
  if (!deal) {
    return NextResponse.json({ error: "견적서를 찾을 수 없습니다." }, { status: 404 });
  }

  return NextResponse.json({ deal });
}
