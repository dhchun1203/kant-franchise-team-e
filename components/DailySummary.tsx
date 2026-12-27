import { getSalesByPeriod } from "@/lib/sales";

// 오늘자 자료(주문 건수, 매출액) 일일 요약
export default async function DailySummary() {
  // "sv-SE"로 YYYY-MM-DD 형식으로 날짜 변환하여 sql에 전달
  const today = new Date().toLocaleDateString("sv-SE", {
    timeZone: "Asia/Seoul",
  });
  // 하루치만 조회하므로 await로 받은 후(먼저 ()처리) [0]으로 첫 행만 꺼냄
  const dailySalesResult = (await getSalesByPeriod(today, today))[0];
  return (
    <article className="box">
      <h2 className="mb-4 text-2xl">일일 매출 요약</h2>
      <div className="text-sm mb-3">{today}</div>
      {/* 주문건수와 매출액이 없으면 0건, 0원으로 나오도록 옵셔널 체이닝, 널병합 연산자 사용*/}
      <div className="flex gap-8">
        <div>
          <p className="text-sm">일일 주문건수</p>
          <p className="font-display text-3xl text-brand">
            {dailySalesResult?.sales_count ?? 0}건
          </p>
        </div>
        <div>
          <p className="text-sm">일일 매출액</p>
          <p className="font-display text-3xl text-brand">
            {(dailySalesResult?.sales_amount ?? 0).toLocaleString("ko-KR")}원
          </p>
        </div>
      </div>
    </article>
  );
}
