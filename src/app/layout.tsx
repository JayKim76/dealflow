import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "딜플로우 (DealFlow) | AI 견적서·제안서·원클릭 승인 SaaS",
  description:
    "미팅 메모만 넣으면 AI가 견적서·제안서를 30초 만에 작성하고, 링크 하나로 열람 추적과 전자서명 승인까지 끝내는 B2B SaaS",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
