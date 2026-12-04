import Link from "next/link";
import {
  ArrowRight,
  Check,
  Eye,
  FileText,
  PenTool,
  Sparkles,
} from "lucide-react";

const PLANS = [
  {
    name: "Free",
    price: "0원",
    period: "/월",
    desc: "견적서 자동화를 처음 시작하는 프리랜서",
    features: [
      "월 3건 견적서 발송",
      "AI 초안 생성 월 5회",
      "기본 템플릿 & 전자서명",
      "PDF 인쇄 및 다운로드",
    ],
    cta: "무료로 시작하기",
    highlight: false,
  },
  {
    name: "Starter",
    price: "14,900원",
    period: "/월",
    desc: "매주 견적서를 보내는 1인 기업·전문 프리랜서",
    features: [
      "무제한 견적서 발송",
      "AI 초안 생성 월 50회",
      "고객 실시간 열람 알림",
      "내 단가표·항목 템플릿 저장",
    ],
    cta: "Starter 시작하기",
    highlight: true,
  },
  {
    name: "Pro",
    price: "29,000원",
    period: "/월",
    desc: "팀 단위 영업 파이프라인이 필요한 에이전시",
    features: [
      "AI 초안 생성 무제한",
      "자체 로고 & 커스텀 도메인",
      "다중 옵션 선택형 견적서",
      "팀원 3인 & 슬랙 웹훅 연동",
    ],
    cta: "Pro 도입하기",
    highlight: false,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-20 border-b border-slate-200/80 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="flex items-center gap-2 font-bold text-lg">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <span>딜플로우 DealFlow</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm font-medium">
            <a href="#pricing" className="text-slate-600 hover:text-slate-900">
              요금제
            </a>
            <Link
              href="/d/acme-landing-2026"
              className="text-slate-600 hover:text-slate-900"
            >
              고객 뷰어 샘플
            </Link>
            <Link
              href="/dashboard"
              className="rounded-lg bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 transition"
            >
              대시보드 열기
            </Link>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-16 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 mb-6">
          <Sparkles className="h-3.5 w-3.5" />
          1인 기업 · 에이전시 · 초기 B2B 팀을 위한 AI 견적·승인 SaaS
        </div>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl leading-tight">
          미팅 메모만 넣으면 30초 만에
          <br />
          <span className="text-indigo-600">견적서·제안서·전자서명</span>까지
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-slate-600 leading-relaxed">
          매번 워드·엑셀을 복사해 PDF로 보내고 답장을 기다리지 마세요. AI가
          항목별 견적서를 만들고, 공유 링크로 고객의 열람 여부와 원클릭 승인까지
          한 번에 추적합니다.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700 transition"
          >
            AI 견적서 바로 만들어보기
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/d/acme-landing-2026"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition"
          >
            고객용 견적 링크 체험하기
          </Link>
        </div>
      </section>

      {/* 3-Step Features */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <FileText className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold">1. AI 견적·제안서 자동 생성</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              카톡·이메일·회의록을 붙여넣으면 Standard / Pro 옵션별 항목과
              예상 일정을 구조화된 견적서로 즉시 생성합니다.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
              <Eye className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold">2. 실시간 링크 열람 추적</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              무거운 PDF 대신 웹 링크를 공유하세요. 고객이 언제 몇 번
              열어봤는지 대시보드에서 실시간으로 확인할 수 있습니다.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-50 text-amber-600">
              <PenTool className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-bold">3. 옵션 선택 & 원클릭 서명</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              고객은 링크 안에서 원하는 플랜을 고르고 마우스/터치로 바로
              서명할 수 있으며, 확정본은 PDF로 저장됩니다.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-6xl px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight">합리적인 구독 요금제</h2>
          <p className="mt-2 text-sm text-slate-600">
            연간 결제 시 20% 할인 · 언제든 플랜 변경 및 해지 가능
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {PLANS.map((plan) => (
            <div
              key={plan.name}
              className={`rounded-2xl p-7 flex flex-col justify-between ${
                plan.highlight
                  ? "border-2 border-indigo-600 bg-white shadow-md"
                  : "border border-slate-200 bg-white shadow-xs"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  {plan.highlight && (
                    <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-semibold text-indigo-700">
                      인기
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs text-slate-500">{plan.desc}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="text-3xl font-extrabold">{plan.price}</span>
                  <span className="text-sm text-slate-500">{plan.period}</span>
                </div>
                <ul className="mt-6 space-y-2.5 text-sm text-slate-700">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2">
                      <Check className="h-4 w-4 text-indigo-600 shrink-0" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                href="/dashboard"
                className={`mt-8 block w-full rounded-xl py-2.5 text-center text-sm font-semibold transition ${
                  plan.highlight
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "bg-slate-100 text-slate-800 hover:bg-slate-200"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
