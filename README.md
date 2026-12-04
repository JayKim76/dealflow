# 딜플로우 (DealFlow)

미팅 메모나 고객 요구사항만 입력하면 **AI가 견적서·제안서를 30초 만에 생성**하고, **공유 링크 하나로 열람 추적·원클릭 전자서명·PDF 저장**까지 처리하는 B2B SaaS MVP입니다.

## 주요 기능
- **랜딩 & 요금제 (`/`)**: 서비스 소개 및 Free / Starter(14,900원) / Pro(29,000원) 구독 플랜 안내
- **AI 견적·제안서 빌더 & 파이프라인 (`/dashboard`)**:
  - 요구사항 입력 → AI 구조화 견적서(Standard / Pro 2안) 자동 생성
  - 항목별 단가 실시간 수정 및 공유 링크 발급
  - 발송·열람·승인 상태 및 열람 횟수 추적
- **고객용 인터랙티브 뷰어 (`/d/[slug]`)**:
  - 자동 열람 카운트 기록
  - 견적 옵션 선택 및 캔버스 전자서명 승인
  - PDF 인쇄 및 저장 지원

## 실행 방법
```bash
npm install
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속하세요.
`.env.example`을 참고하여 `OPENAI_API_KEY` 또는 `GEMINI_API_KEY`를 설정하면 실제 LLM으로 견적서를 생성하며, 미설정 시에도 내장 데모 엔진으로 모든 기능을 테스트할 수 있습니다.

## 프로덕션 DB 연동
`supabase/schema.sql`을 Supabase SQL Editor에서 실행하면 `profiles`, `price_items`, `deals`, `deal_views` 테이블과 RLS 정책이 생성됩니다.
