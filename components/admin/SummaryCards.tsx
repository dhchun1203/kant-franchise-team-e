// 요약 카드. 받은 숫자를 그대로 보여 준다.
import type { AdminSummary } from "@/lib/admin";
// 부모가 넘겨주는 props의 모양
type SummaryCardsProps = {
  summary: AdminSummary;
};
export default function SummaryCards({ summary }: SummaryCardsProps) {
  return (
    <section className="box">
      <h2 className="mb-4 text-2xl">요약</h2>
      {/* 카드 하나가 이름(dt)과 숫자(dd) 한 쌍이다. */}
      <dl className="flex gap-8">
        <div>
          <dt className="text-sm">전체 회원 수</dt>
          <dd className="font-display text-3xl text-brand">
            {summary.userCount.toLocaleString("ko-KR")}명
          </dd>
        </div>
        <div>
          <dt className="text-sm">상품 수</dt>
          <dd className="font-display text-3xl text-brand">
            {summary.menuCount.toLocaleString("ko-KR")}개
          </dd>
        </div>
      </dl>
    </section>
  );
}
