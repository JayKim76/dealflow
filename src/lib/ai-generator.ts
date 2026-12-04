import type { QuoteOption } from "@/types/deal";

export interface GeneratedProposal {
  title: string;
  summary: string;
  timeline: string;
  options: QuoteOption[];
  engine: "openai" | "gemini" | "demo";
}

function buildDemoProposal(prompt: string, clientName: string): GeneratedProposal {
  const lower = prompt.toLowerCase();
  const isDesign =
    lower.includes("디자인") ||
    lower.includes("브랜딩") ||
    lower.includes("로고") ||
    lower.includes("ui");
  const isMarketing =
    lower.includes("마케팅") ||
    lower.includes("광고") ||
    lower.includes("콘텐츠") ||
    lower.includes("인스타");

  if (isMarketing) {
    return {
      title: `${clientName} 퍼포먼스 마케팅 및 콘텐츠 운영 제안서`,
      summary: `${clientName}의 신규 고객 유입과 전환율 개선을 목표로, 요청하신 내용을 반영하여 월간 콘텐츠 제작 및 광고 매체 운영안을 구성했습니다.`,
      timeline: "계약 체결 후 1주 내 세팅 완료 및 1개월 단위 스프린트 운영",
      engine: "demo",
      options: [
        {
          id: "opt-standard",
          name: "Standard (핵심 채널 운영)",
          description: "인스타그램/네이버 중심 콘텐츠 제작 및 기본 광고 집행",
          items: [
            {
              id: "m1",
              name: "타겟 분석 및 캠페인 전략 수립",
              description: "고객 페르소나 정의 및 핵심 KPI 설계",
              quantity: 1,
              unit: "식",
              unitPrice: 500000,
            },
            {
              id: "m2",
              name: "카드뉴스·숏폼 광고 소재 제작",
              description: "월 8건 소재 기획 및 디자인",
              quantity: 8,
              unit: "건",
              unitPrice: 150000,
            },
            {
              id: "m3",
              name: "매체 세팅 및 주간 성과 리포팅",
              description: "메타·네이버 광고 최적화 및 주간 리포트",
              quantity: 1,
              unit: "월",
              unitPrice: 700000,
            },
          ],
        },
        {
          id: "opt-pro",
          name: "Pro (풀퍼널 그로스 패키지)",
          badge: "추천",
          description: "A/B 테스트 랜딩페이지 최적화 + 뉴스레터 CRM 포함",
          items: [
            {
              id: "m1",
              name: "풀퍼널 그로스 전략 및 A/B 테스트 설계",
              description: "유입-전환-재구매 단계별 퍼널 최적화",
              quantity: 1,
              unit: "식",
              unitPrice: 800000,
            },
            {
              id: "m2",
              name: "고전환 광고 소재 및 랜딩 카피 제작",
              description: "월 14건 소재 + 랜딩 섹션 개선",
              quantity: 14,
              unit: "건",
              unitPrice: 150000,
            },
            {
              id: "m3",
              name: "전담 매니징 및 CRM 자동화 세팅",
              description: "주간 미팅 및 리드 팔로업 자동화",
              quantity: 1,
              unit: "월",
              unitPrice: 1100000,
            },
          ],
        },
      ],
    };
  }

  if (isDesign) {
    return {
      title: `${clientName} 브랜드 아이덴티티 및 UI/UX 디자인 견적서`,
      summary: `${clientName}의 서비스 방향성에 맞춘 일관된 브랜드 경험과 사용자 중심의 UI/UX 설계를 제안합니다.`,
      timeline: "착수 후 3주 (컨셉 도출 1주 · 시안 및 시스템화 2주)",
      engine: "demo",
      options: [
        {
          id: "opt-standard",
          name: "Standard (핵심 UI/UX 디자인)",
          description: "주요 화면 10P 이내 반응형 디자인 및 Figma 핸드오프",
          items: [
            {
              id: "d1",
              name: "UX 리서치 및 와이어프레임 설계",
              description: "사용자 플로우 정리 및 화면 설계서",
              quantity: 1,
              unit: "식",
              unitPrice: 700000,
            },
            {
              id: "d2",
              name: "메인 및 핵심 페이지 UI 디자인",
              description: "PC/모바일 반응형 시안 10페이지",
              quantity: 10,
              unit: "P",
              unitPrice: 180000,
            },
          ],
        },
        {
          id: "opt-pro",
          name: "Pro (브랜딩 + 디자인 시스템)",
          badge: "추천",
          description: "로고/컬러 가이드 + 전체 UI + 재사용 가능한 디자인 시스템",
          items: [
            {
              id: "d1",
              name: "브랜드 로고 및 컬러/타이포 가이드",
              description: "로고 시안 3종 및 브랜드 가이드북",
              quantity: 1,
              unit: "식",
              unitPrice: 1200000,
            },
            {
              id: "d2",
              name: "전체 UI/UX 디자인 및 디자인 시스템",
              description: "Figma 컴포넌트 라이브러리 및 15페이지 설계",
              quantity: 1,
              unit: "식",
              unitPrice: 2800000,
            },
          ],
        },
      ],
    };
  }

  return {
    title: `${clientName} 맞춤형 웹/SaaS 구축 프로젝트 견적서`,
    summary: `요청하신 "${prompt.slice(0, 70).trim()}${prompt.length > 70 ? "..." : ""}" 요구사항을 바탕으로 기획·디자인·개발 전 과정을 효율적으로 수행하는 2가지 옵션을 제안합니다.`,
    timeline: "계약 체결 후 4주 (기획/디자인 1.5주 · 개발 2주 · QA/배포 0.5주)",
    engine: "demo",
    options: [
      {
        id: "opt-standard",
        name: "Standard (MVP 빠른 런칭)",
        description: "핵심 기능 중심의 4주 완성 실속형 구축 플랜",
        items: [
          {
            id: "w1",
            name: "요구사항 정의 및 화면 기획",
            description: "기능 명세서 및 핵심 사용자 플로우 설계",
            quantity: 1,
            unit: "식",
            unitPrice: 900000,
          },
          {
            id: "w2",
            name: "UI/UX 디자인 및 반응형 퍼블리싱",
            description: "PC/모바일 최적화 인터페이스 구현",
            quantity: 1,
            unit: "식",
            unitPrice: 1600000,
          },
          {
            id: "w3",
            name: "백엔드 API 및 DB 구축",
            description: "인증, 핵심 CRUD, 관리자 페이지 및 클라우드 배포",
            quantity: 1,
            unit: "식",
            unitPrice: 2000000,
          },
        ],
      },
      {
        id: "opt-pro",
        name: "Pro (AI 기능 + 결제 연동 풀패키지)",
        badge: "추천",
        description: "MVP 전체 + LLM AI 자동화 + 구독 결제(PG) + 1개월 유지보수",
        items: [
          {
            id: "w1",
            name: "서비스 기획 및 데이터 모델링",
            description: "확장 가능한 SaaS 아키텍처 및 프롬프트 설계",
            quantity: 1,
            unit: "식",
            unitPrice: 1100000,
          },
          {
            id: "w2",
            name: "UI/UX 디자인 시스템 & 프론트엔드",
            description: "브랜드 맞춤형 대시보드 및 인터랙티브 UI",
            quantity: 1,
            unit: "식",
            unitPrice: 2100000,
          },
          {
            id: "w3",
            name: "AI 엔진 + 정기결제 + 1개월 무상 유지보수",
            description: "LLM API 연동, 토스/포트원 결제, 모니터링 세팅",
            quantity: 1,
            unit: "식",
            unitPrice: 2800000,
          },
        ],
      },
    ],
  };
}

export async function generateProposal(
  prompt: string,
  clientName: string
): Promise<GeneratedProposal> {
  const systemPrompt = `당신은 한국 B2B 프리랜서·에이전시를 돕는 전문 견적서/제안서 작성 AI입니다.
사용자의 요청사항을 분석해 반드시 아래 JSON 스키마로만 응답하세요.
{
  "title": "견적서 제목 (한국어)",
  "summary": "2문장 이내의 전문적인 제안 요약",
  "timeline": "예상 일정 (예: 착수 후 3주)",
  "options": [
    {
      "id": "opt-standard",
      "name": "Standard (플랜명)",
      "description": "한 줄 설명",
      "items": [
        { "id": "i1", "name": "항목명", "description": "세부 설명", "quantity": 1, "unit": "식", "unitPrice": 1000000 }
      ]
    },
    {
      "id": "opt-pro",
      "name": "Pro (추천 플랜명)",
      "badge": "추천",
      "description": "한 줄 설명",
      "items": [ ... ]
    }
  ]
}`;

  const openAiKey = process.env.OPENAI_API_KEY;
  if (openAiKey) {
    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openAiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          response_format: { type: "json_object" },
          messages: [
            { role: "system", content: systemPrompt },
            {
              role: "user",
              content: `고객사: ${clientName}\n요구사항: ${prompt}`,
            },
          ],
        }),
      });
      if (res.ok) {
        const data = await res.json();
        const parsed = JSON.parse(data.choices[0].message.content);
        return { ...parsed, engine: "openai" };
      }
    } catch {
      // Fallback to demo engine
    }
  }

  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: `${systemPrompt}\n\n고객사: ${clientName}\n요구사항: ${prompt}`,
                  },
                ],
              },
            ],
            generationConfig: { responseMimeType: "application/json" },
          }),
        }
      );
      if (res.ok) {
        const data = await res.json();
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const parsed = JSON.parse(text);
          return { ...parsed, engine: "gemini" };
        }
      }
    } catch {
      // Fallback to demo engine
    }
  }

  return buildDemoProposal(prompt, clientName);
}
