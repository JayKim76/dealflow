export type DealStatus = "draft" | "sent" | "viewed" | "approved";

export interface QuoteItem {
  id: string;
  name: string;
  description: string;
  quantity: number;
  unit: string;
  unitPrice: number;
}

export interface QuoteOption {
  id: string;
  name: string;
  badge?: string;
  description: string;
  items: QuoteItem[];
}

export interface Deal {
  id: string;
  slug: string;
  title: string;
  clientName: string;
  clientEmail?: string;
  senderName: string;
  summary: string;
  timeline: string;
  status: DealStatus;
  options: QuoteOption[];
  selectedOptionId?: string;
  signatureDataUrl?: string;
  approvedBy?: string;
  approvedAt?: string;
  viewCount: number;
  lastViewedAt?: string;
  createdAt: string;
}

export function calcOptionTotal(option: QuoteOption): number {
  return option.items.reduce(
    (sum, item) => sum + item.quantity * item.unitPrice,
    0
  );
}

export function formatKRW(amount: number): string {
  return new Intl.NumberFormat("ko-KR").format(amount) + "원";
}
