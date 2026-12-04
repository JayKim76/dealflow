import { promises as fs } from "fs";
import os from "os";
import path from "path";
import type { Deal, QuoteOption } from "@/types/deal";

const DATA_FILE = process.env.VERCEL
  ? path.join(os.tmpdir(), ".dealflow-data.json")
  : path.join(process.cwd(), ".dealflow-data.json");

const SEED_DEALS: Deal[] = [
  {
    id: "deal-seed-1",
    slug: "acme-landing-2026",
    title: "B2B SaaS 랜딩페이지 및 브랜드 리뉴얼 견적서",
    clientName: "에이씨엠이(주)",
    clientEmail: "contact@acme.kr",
    senderName: "딜플로우 스튜디오",
    summary:
      "신규 B2B SaaS 런칭에 맞춘 반응형 랜딩페이지 기획·디자인·Next.js 퍼블리싱 및 SEO 기본 세팅을 포함한 통합 제안서입니다.",
    timeline: "계약 체결 후 3주 (기획 1주 · 디자인 1주 · 개발/검수 1주)",
    status: "viewed",
    viewCount: 3,
    lastViewedAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    options: [
      {
        id: "opt-standard",
        name: "Standard (기본 패키지)",
        description: "핵심 랜딩페이지 + 문의 폼 연동 중심의 실속형 구성",
        items: [
          {
            id: "i1",
            name: "정보구조(IA) 및 카피라이팅 기획",
            description: "메인·요금제·문의 섹션 스토리보드 및 전환 카피",
            quantity: 1,
            unit: "식",
            unitPrice: 800000,
          },
          {
            id: "i2",
            name: "반응형 UI/UX 디자인 (PC/모바일)",
            description: "Figma 디자인 시스템 및 컴포넌트 5종",
            quantity: 1,
            unit: "식",
            unitPrice: 1500000,
          },
          {
            id: "i3",
            name: "Next.js 프론트엔드 개발 및 배포",
            description: "Vercel 배포, 메타태그·OG 이미지 SEO 세팅",
            quantity: 1,
            unit: "식",
            unitPrice: 1700000,
          },
        ],
      },
      {
        id: "opt-pro",
        name: "Pro (블로그 + CRM 연동)",
        badge: "추천",
        description: "Standard 전체 + 노션/CMS 연동 블로그 + 슬랙 리드 알림",
        items: [
          {
            id: "i1",
            name: "정보구조(IA) 및 카피라이팅 기획",
            description: "메인·요금제·사례·블로그 전체 구성",
            quantity: 1,
            unit: "식",
            unitPrice: 800000,
          },
          {
            id: "i2",
            name: "반응형 UI/UX 디자인 (PC/모바일)",
            description: "Figma 디자인 시스템 및 컴포넌트 10종",
            quantity: 1,
            unit: "식",
            unitPrice: 1900000,
          },
          {
            id: "i3",
            name: "Next.js 개발 + CMS 블로그 + 슬랙 웹훅",
            description: "문의 접수 시 슬랙 즉시 알림 및 SEO 구조화 데이터",
            quantity: 1,
            unit: "식",
            unitPrice: 2300000,
          },
        ],
      },
    ],
  },
  {
    id: "deal-seed-2",
    slug: "hansol-video-2026",
    title: "제품 홍보 모션그래픽 영상 3편 제작 견적",
    clientName: "한솔테크",
    senderName: "딜플로우 스튜디오",
    summary:
      "유튜브·링크드인 광고용 60초 제품 소개 모션그래픽 1편 및 15초 숏폼 리사이징 2편 제작 제안입니다.",
    timeline: "착수 후 2주",
    status: "approved",
    selectedOptionId: "opt-basic",
    approvedBy: "김한솔 팀장",
    approvedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    viewCount: 5,
    lastViewedAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(),
    options: [
      {
        id: "opt-basic",
        name: "모션그래픽 풀패키지",
        badge: "확정",
        description: "기획/스토리보드 + 60초 본편 + 15초 숏폼 2종 + 성우/BGM",
        items: [
          {
            id: "v1",
            name: "스크립트 및 스토리보드 기획",
            description: "핵심 소구점 정리 및 씬별 콘티 제작",
            quantity: 1,
            unit: "식",
            unitPrice: 500000,
          },
          {
            id: "v2",
            name: "2D 모션그래픽 제작 (60초)",
            description: "FHD 1080p 마스터링 및 자막",
            quantity: 1,
            unit: "편",
            unitPrice: 1800000,
          },
          {
            id: "v3",
            name: "숏폼 리사이징 (9:16, 15초)",
            description: "릴스/쇼츠용 편집본",
            quantity: 2,
            unit: "편",
            unitPrice: 300000,
          },
        ],
      },
    ],
  },
];

async function readDeals(): Promise<Deal[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Deal[];
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify(SEED_DEALS, null, 2), "utf-8");
    return SEED_DEALS;
  }
}

async function writeDeals(deals: Deal[]): Promise<void> {
  await fs.writeFile(DATA_FILE, JSON.stringify(deals, null, 2), "utf-8");
}

export async function listDeals(): Promise<Deal[]> {
  const deals = await readDeals();
  return deals.sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export async function getDealBySlug(slug: string): Promise<Deal | null> {
  const deals = await readDeals();
  return deals.find((d) => d.slug === slug) ?? null;
}

export async function createDeal(input: {
  title: string;
  clientName: string;
  clientEmail?: string;
  senderName?: string;
  summary: string;
  timeline: string;
  options: QuoteOption[];
}): Promise<Deal> {
  const deals = await readDeals();
  const id = "deal-" + Date.now().toString(36);
  const slug =
    "d-" +
    Math.random().toString(36).slice(2, 7) +
    "-" +
    Date.now().toString(36).slice(-4);

  const newDeal: Deal = {
    id,
    slug,
    title: input.title,
    clientName: input.clientName,
    clientEmail: input.clientEmail,
    senderName: input.senderName?.trim() || "딜플로우 스튜디오",
    summary: input.summary,
    timeline: input.timeline,
    status: "sent",
    options: input.options,
    viewCount: 0,
    createdAt: new Date().toISOString(),
  };

  deals.unshift(newDeal);
  await writeDeals(deals);
  return newDeal;
}

export async function recordDealView(slug: string): Promise<Deal | null> {
  const deals = await readDeals();
  const idx = deals.findIndex((d) => d.slug === slug);
  if (idx === -1) return null;

  const deal = deals[idx];
  deal.viewCount += 1;
  deal.lastViewedAt = new Date().toISOString();
  if (deal.status === "sent" || deal.status === "draft") {
    deal.status = "viewed";
  }
  deals[idx] = deal;
  await writeDeals(deals);
  return deal;
}

export async function approveDeal(
  slug: string,
  payload: {
    selectedOptionId: string;
    approvedBy: string;
    signatureDataUrl: string;
  }
): Promise<Deal | null> {
  const deals = await readDeals();
  const idx = deals.findIndex((d) => d.slug === slug);
  if (idx === -1) return null;

  const deal = deals[idx];
  deal.status = "approved";
  deal.selectedOptionId = payload.selectedOptionId;
  deal.approvedBy = payload.approvedBy;
  deal.signatureDataUrl = payload.signatureDataUrl;
  deal.approvedAt = new Date().toISOString();
  deals[idx] = deal;
  await writeDeals(deals);
  return deal;
}
