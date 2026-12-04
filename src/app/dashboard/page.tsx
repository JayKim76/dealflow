"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Copy,
  ExternalLink,
  Eye,
  Loader2,
  Plus,
  Send,
  Sparkles,
} from "lucide-react";
import { calcOptionTotal, formatKRW, type Deal, type QuoteOption } from "@/types/deal";

const STATUS_BADGE: Record<Deal["status"], { label: string; cls: string }> = {
  draft: { label: "작성 중", cls: "bg-slate-100 text-slate-700" },
  sent: { label: "발송 완료", cls: "bg-blue-50 text-blue-700" },
  viewed: { label: "열람함", cls: "bg-amber-50 text-amber-700" },
  approved: { label: "승인 완료", cls: "bg-emerald-50 text-emerald-700" },
};

export default function DashboardPage() {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [loadingDeals, setLoadingDeals] = useState(true);

  const [clientName, setClientName] = useState("");
  const [senderName, setSenderName] = useState("딜플로우 스튜디오");
  const [prompt, setPrompt] = useState("");
  const [generating, setGenerating] = useState(false);
  const [saving, setSaving] = useState(false);

  const [draftTitle, setDraftTitle] = useState("");
  const [draftSummary, setDraftSummary] = useState("");
  const [draftTimeline, setDraftTimeline] = useState("");
  const [draftOptions, setDraftOptions] = useState<QuoteOption[]>([]);
  const [engineUsed, setEngineUsed] = useState<string>("");
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const fetchDeals = async () => {
    setLoadingDeals(true);
    try {
      const res = await fetch("/api/deals");
      const data = await res.json();
      setDeals(data.deals || []);
    } finally {
      setLoadingDeals(false);
    }
  };

  useEffect(() => {
    fetchDeals();
  }, []);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setErrorMsg("고객 요구사항이나 미팅 메모를 입력해 주세요.");
      return;
    }
    setErrorMsg(null);
    setGenerating(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt,
          clientName: clientName.trim() || "신규 고객사",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "생성 실패");
      setDraftTitle(data.title);
      setDraftSummary(data.summary);
      setDraftTimeline(data.timeline);
      setDraftOptions(data.options || []);
      setEngineUsed(data.engine || "demo");
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "AI 생성 오류");
    } finally {
      setGenerating(false);
    }
  };

  const handleSaveAndShare = async () => {
    if (!draftTitle || draftOptions.length === 0) return;
    setSaving(true);
    setErrorMsg(null);
    try {
      const res = await fetch("/api/deals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: draftTitle,
          clientName: clientName.trim() || "신규 고객사",
          senderName,
          summary: draftSummary,
          timeline: draftTimeline,
          options: draftOptions,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "저장 실패");
      setDraftTitle("");
      setDraftSummary("");
      setDraftTimeline("");
      setDraftOptions([]);
      setPrompt("");
      setClientName("");
      await fetchDeals();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "저장 오류");
    } finally {
      setSaving(false);
    }
  };

  const updateItemPrice = (optIdx: number, itemIdx: number, price: number) => {
    setDraftOptions((prev) =>
      prev.map((opt, oi) =>
        oi !== optIdx
          ? opt
          : {
              ...opt,
              items: opt.items.map((it, ii) =>
                ii !== itemIdx ? it : { ...it, unitPrice: Math.max(0, price) }
              ),
            }
      )
    );
  };

  const copyShareUrl = (slug: string) => {
    const url = `${window.location.origin}/d/${slug}`;
    navigator.clipboard.writeText(url);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <span>딜플로우 대시보드</span>
          </Link>
          <div className="flex items-center gap-3 text-xs text-slate-500">
            <span className="rounded-full bg-indigo-50 px-3 py-1 font-medium text-indigo-700">
              Free 플랜 체험 중
            </span>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-8 px-6 py-8 lg:grid-cols-12">
        {/* Left: AI Builder */}
        <section className="lg:col-span-7 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-indigo-600" />
              <h2 className="text-lg font-bold">AI 견적·제안서 생성기</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 mb-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  고객사 / 담당자명
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder="예: 주식회사 브라이트"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  발신자 (내 회사/스튜디오)
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>
            </div>

            <label className="block text-xs font-semibold text-slate-600 mb-1">
              고객 요구사항 또는 미팅 메모
            </label>
            <textarea
              rows={4}
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="예: B2B SaaS 랜딩페이지 리뉴얼과 블로그 CMS 연동 원함. 3주 내 오픈 희망, 디자인 포함."
              className="w-full rounded-xl border border-slate-300 p-3.5 text-sm focus:border-indigo-500 focus:outline-none"
            />

            {errorMsg && (
              <p className="mt-2 text-xs font-medium text-rose-600">{errorMsg}</p>
            )}

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap gap-2 text-xs">
                <button
                  type="button"
                  onClick={() =>
                    setPrompt("B2B SaaS 랜딩페이지 구축 및 슬랙 문의 연동, 3주 내 오픈")
                  }
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-600 hover:bg-slate-200"
                >
                  + 웹 구축 예시
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPrompt("브랜드 로고 리뉴얼 및 서비스 UI/UX 디자인 10페이지")
                  }
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-600 hover:bg-slate-200"
                >
                  + 디자인 예시
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setPrompt("인스타그램 퍼포먼스 마케팅 및 월간 카드뉴스 콘텐츠 운영")
                  }
                  className="rounded-lg bg-slate-100 px-2.5 py-1 text-slate-600 hover:bg-slate-200"
                >
                  + 마케팅 예시
                </button>
              </div>
              <button
                type="button"
                onClick={handleGenerate}
                disabled={generating}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {generating ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                AI 초안 생성하기
              </button>
            </div>
          </div>

          {/* Generated Draft Editor */}
          {draftOptions.length > 0 && (
            <div className="rounded-2xl border border-indigo-200 bg-white p-6 shadow-xs space-y-5">
              <div className="flex items-center justify-between">
                <h3 className="text-base font-bold text-indigo-900">
                  생성된 견적서 미리보기 및 단가 수정
                </h3>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">
                  엔진: {engineUsed}
                </span>
              </div>

              <div className="space-y-3">
                <input
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 font-semibold text-sm"
                />
                <textarea
                  rows={2}
                  value={draftSummary}
                  onChange={(e) => setDraftSummary(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm text-slate-700"
                />
                <input
                  type="text"
                  value={draftTimeline}
                  onChange={(e) => setDraftTimeline(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs text-slate-600"
                />
              </div>

              <div className="space-y-4">
                {draftOptions.map((opt, oi) => (
                  <div
                    key={opt.id}
                    className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-bold text-sm">{opt.name}</span>
                        <p className="text-xs text-slate-500">{opt.description}</p>
                      </div>
                      <span className="text-sm font-bold text-indigo-700">
                        {formatKRW(calcOptionTotal(opt))}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {opt.items.map((item, ii) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between gap-3 rounded-lg bg-white px-3 py-2 border border-slate-200 text-xs"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="font-medium text-slate-800 truncate">
                              {item.name} ({item.quantity}
                              {item.unit})
                            </div>
                            <div className="text-slate-500 truncate">
                              {item.description}
                            </div>
                          </div>
                          <input
                            type="number"
                            value={item.unitPrice}
                            onChange={(e) =>
                              updateItemPrice(oi, ii, Number(e.target.value))
                            }
                            className="w-28 rounded-lg border border-slate-300 px-2 py-1 text-right font-semibold"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={handleSaveAndShare}
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-60"
                >
                  {saving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Send className="h-4 w-4" />
                  )}
                  저장하고 공유 링크 발급
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Right: Deal Pipeline */}
        <section className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold">발송 및 승인 파이프라인</h2>
            <span className="text-xs text-slate-500">총 {deals.length}건</span>
          </div>

          {loadingDeals ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              불러오는 중...
            </div>
          ) : (
            <div className="space-y-3">
              {deals.map((deal) => {
                const badge = STATUS_BADGE[deal.status];
                const firstOption = deal.options[0];
                const selectedOpt =
                  deal.options.find((o) => o.id === deal.selectedOptionId) ||
                  firstOption;
                return (
                  <div
                    key={deal.id}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${badge.cls}`}
                        >
                          {badge.label}
                        </span>
                        <h3 className="mt-1.5 font-bold text-sm text-slate-900">
                          {deal.title}
                        </h3>
                        <p className="text-xs text-slate-500">
                          고객사: {deal.clientName}
                          {selectedOpt
                            ? ` · ${formatKRW(calcOptionTotal(selectedOpt))}`
                            : ""}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-slate-500 shrink-0">
                        <Eye className="h-3.5 w-3.5" />
                        <span>{deal.viewCount}회</span>
                      </div>
                    </div>

                    {deal.status === "approved" && deal.approvedBy && (
                      <div className="flex items-center gap-1.5 rounded-lg bg-emerald-50 px-3 py-1.5 text-xs text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>
                          {deal.approvedBy} 님이 전자서명 완료
                        </span>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                      <button
                        type="button"
                        onClick={() => copyShareUrl(deal.slug)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-indigo-600"
                      >
                        <Copy className="h-3.5 w-3.5" />
                        {copiedSlug === deal.slug ? "링크 복사됨!" : "공유 링크 복사"}
                      </button>
                      <Link
                        href={`/d/${deal.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline"
                      >
                        고객 뷰어 열기
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}

              {deals.length === 0 && (
                <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500">
                  <Plus className="mx-auto h-6 w-6 mb-2 text-slate-400" />
                  왼쪽 AI 생성기로 첫 견적서를 만들어 보세요.
                </div>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
