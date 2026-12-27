// 차트에 쓸 데이터를 DB에서 읽어 ChartView에 넘겨준다
import { getSalesByPeriod, getSalesByCategory } from "@/lib/sales";
import { ChartView } from "@/components/ChartView";

export default async function SalesCharts() {
  // 조회 기간 (7일 = startdate 6일전부터 enddate 오늘까지)
  const endDate = new Date().toLocaleDateString("sv-SE", {
    timeZone: "Asia/Seoul",
  });

  // startdate (6일전) 연산 ===

  // 날짜 계산을 위해 Date 객체로 변환
  const start = new Date(endDate);

  // 6일 전 날짜 계산 (UTC 기준으로 날짜 연산)
  start.setUTCDate(start.getUTCDate() - 6);

  // YYYY-MM-DD 형식으로 문자열 변환
  const startDate = start.toISOString().slice(0, 10);

  // 기간별 주문 건수 및 매출액 조회, 카테고리별 매출액 조회
  const [periodSales, categorySales] = await Promise.all([
    getSalesByPeriod(startDate, endDate),
    getSalesByCategory(),
  ]);

  // 조회 데이터를 클라이언트 컴포넌트(ChartView)에 전달
  return <ChartView periodSales={periodSales} categorySales={categorySales} />;
}
