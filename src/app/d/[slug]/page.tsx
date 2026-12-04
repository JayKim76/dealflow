"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import {
  CheckCircle2,
  Clock,
  Printer,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { SignaturePad } from "@/components/SignaturePad";
import { calcOptionTotal, formatKRW, type Deal } from "@/types/deal";

export default function DealViewerPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug;

  const [deal, setDeal] = useState<Deal | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedOptionId, setSelectedOptionId] = useState<string>("");
  const [approvedBy, setApprovedBy] = useState("");
  const [signatureDataUrl, setSignatureDataUrl] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!slug) return;
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/deals/${slug}?track=1`);
        if (!res.ok) {
          setDeal(null);
          return;
        }
        const data = await res.json();
        if (cancelled) return;
        setDeal(data.deal);
        setSelectedOptionId(
          data.deal.selectedOptionId || data.deal.options?.[0]?.id || ""
        );
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  const handleApprove = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!slug || !selectedOptionId) return;
    if (!approvedBy.trim()) {
      setErrorMsg("승인자 성함(또는 직함)을 입력해 주세요.");
      return;
    }
    if (!signatureDataUrl) {
      setErrorMsg("전자서명란에 서명해 주세요.");
      return;
    }

    setErrorMsg(null);
    setSubmitting(true);
    try {
      const res = await fetch(`/api/deals/${slug}/approve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          selectedOptionId,
          approvedBy: approvedBy.trim(),
          signatureDataUrl,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "승인 처리 실패");
      setDeal(data.deal);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "오류가 발생했습니다.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 text-sm text-slate-500">
        견적서를 불러오는 중입니다...
      </div>
    );
  }

  if (!deal) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <h1 className="text-xl font-bold text-slate-900">
          견적서를 찾을 수 없습니다
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          링크가 만료되었거나 잘못된 주소입니다.
        </p>
        <Link
          href="/dashboard"
          className="mt-6 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
        >
          대시보드로 돌아가기
        </Link>
      </div>
    );
  }

  const activeOption =
    deal.options.find((o) => o.id === selectedOptionId) || deal.options[0];
  const totalAmount = activeOption ? calcOptionTotal(activeOption) : 0;

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      {/* Top Action Bar */}
      <div className="no-print mx-auto mb-4 flex max-w-4xl items-center justify-between">
        <Link
          href="/dashboard"
          className="text-xs font-medium text-slate-600 hover:text-slate-900"
        >
          ← 대시보드로 돌아가기
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
        >
          <Printer className="h-3.5 w-3.5" />
          PDF 인쇄 / 저장
        </button>
      </div>

      {/* Document Card */}
      <article className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-8 sm:p-10 shadow-sm space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 mb-2">
              <Sparkles className="h-3.5 w-3.5" />
              {deal.senderName} 공식 제안 및 견적서
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              {deal.title}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              수신: <strong className="text-slate-900">{deal.clientName}</strong>{" "}
              귀중
            </p>
          </div>
          <div className="text-right text-xs text-slate-500 space-y-1">
            <div>
              발행일: {new Date(deal.createdAt).toLocaleDateString("ko-KR")}
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 font-medium text-slate-700">
              <Clock className="h-3 w-3" />
              {deal.timeline}
            </div>
          </div>
        </div>

        {/* Summary */}
        <section>
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500 mb-2">
            프로젝트 개요
          </h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed bg-slate-50 rounded-xl p-4 border border-slate-100">
            {deal.summary}
          </p>
        </section>

        {/* Option Selector */}
        <section className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
            견적 옵션 선택
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {deal.options.map((opt) => {
              const isSelected = opt.id === selectedOptionId;
              return (
                <button
                  key={opt.id}
                  type="button"
                  disabled={deal.status === "approved"}
                  onClick={() => setSelectedOptionId(opt.id)}
                  className={`text-left rounded-xl p-4 border-2 transition ${
                    isSelected
                      ? "border-indigo-600 bg-indigo-50/40"
                      : "border-slate-200 hover:border-slate-300 bg-white"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-slate-900">
                      {opt.name}
                    </span>
                    {opt.badge && (
                      <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                        {opt.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{opt.description}</p>
                  <div className="mt-3 text-lg font-extrabold text-indigo-700">
                    {formatKRW(calcOptionTotal(opt))}
                    <span className="text-xs font-normal text-slate-500 ml-1">
                      (VAT 별도)
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Line Items */}
        {activeOption && (
          <section className="space-y-3">
            <h2 className="text-sm font-bold uppercase tracking-wide text-slate-500">
              상세 견적 내역 — {activeOption.name}
            </h2>
            <div className="overflow-hidden rounded-xl border border-slate-200">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-xs text-slate-600">
                  <tr>
                    <th className="px-4 py-3 text-left font-semibold">항목</th>
                    <th className="px-4 py-3 text-center font-semibold">수량</th>
                    <th className="px-4 py-3 text-right font-semibold">단가</th>
                    <th className="px-4 py-3 text-right font-semibold">금액</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {activeOption.items.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-900">
                          {item.name}
                        </div>
                        <div className="text-xs text-slate-500">
                          {item.description}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center text-slate-700">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="px-4 py-3 text-right text-slate-700">
                        {formatKRW(item.unitPrice)}
                      </td>
                      <td className="px-4 py-3 text-right font-semibold text-slate-900">
                        {formatKRW(item.quantity * item.unitPrice)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-50 font-bold">
                  <tr>
                    <td colSpan={3} className="px-4 py-3 text-right text-slate-700">
                      총 합계 (VAT 별도)
                    </td>
                    <td className="px-4 py-3 text-right text-lg text-indigo-700">
                      {formatKRW(totalAmount)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </section>
        )}

        {/* Approval / Signature Section */}
        <section className="border-t border-slate-200 pt-6">
          {deal.status === "approved" ? (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 space-y-3">
              <div className="flex items-center gap-2 text-emerald-800 font-bold">
                <CheckCircle2 className="h-5 w-5" />
                <span>견적 및 제안이 최종 승인되었습니다</span>
              </div>
              <div className="text-xs text-emerald-700 space-y-1">
                <div>승인자: {deal.approvedBy}</div>
                <div>
                  승인 일시:{" "}
                  {deal.approvedAt
                    ? new Date(deal.approvedAt).toLocaleString("ko-KR")
                    : "-"}
                </div>
              </div>
              {deal.signatureDataUrl && (
                <div className="mt-2 inline-block rounded-xl border border-emerald-200 bg-white p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={deal.signatureDataUrl}
                    alt="전자서명"
                    className="h-20 object-contain"
                  />
                </div>
              )}
            </div>
          ) : (
            <form onSubmit={handleApprove} className="no-print space-y-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-indigo-600" />
                <h2 className="text-base font-bold text-slate-900">
                  원클릭 승인 및 전자서명
                </h2>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  승인자 성함 및 직함
                </label>
                <input
                  type="text"
                  value={approvedBy}
                  onChange={(e) => setApprovedBy(e.target.value)}
                  placeholder="예: 홍길동 대표"
                  className="w-full max-w-sm rounded-xl border border-slate-300 px-3.5 py-2 text-sm focus:border-indigo-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  전자서명
                </label>
                <SignaturePad onChange={setSignatureDataUrl} />
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-rose-600">{errorMsg}</p>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {submitting
                  ? "승인 처리 중..."
                  : `${formatKRW(totalAmount)} 견적으로 최종 승인하기`}
              </button>
            </form>
          )}
        </section>

        {/* Powered By Badge */}
        <footer className="border-t border-slate-100 pt-4 text-center text-xs text-slate-400">
          Powered by <strong className="text-slate-600">딜플로우 (DealFlow)</strong> — 30초 만에 만드는 AI 견적·승인 SaaS
        </footer>
      </article>
    </div>
  );
}
