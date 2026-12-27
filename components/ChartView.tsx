"use client";
// 매출 차트 3개(막대, 선, 도넛). recharts는 브라우저에서 그려서 "use client"가 필요하다

import type { CategorySales, SalesSummary } from "@/lib/types";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  LineChart,
  Line,
  CartesianGrid,
  PieChart,
  Legend,
  Pie,
} from "recharts";

// 부모가 넘겨주는 props의 모양
type ChartViewProps = {
  periodSales: SalesSummary[];
  categorySales: CategorySales[];
};

export function ChartView({ periodSales, categorySales }: ChartViewProps) {
  // 카테고리별 매출액을 합산하여 전체 매출액 계산
  const totalAmount = categorySales.reduce(
    (sum, item) => sum + item.category_amount,
    0,
  );
  // 카테고리 색상 배열. 메뉴 카테고리가 11개라 색도 11개를 둔다
  const colors = [
    "#1F7A4D",
    "#C6E94B",
    "#F2A93B",
    "#6DB65B",
    "#D9573F",
    "#87C9C3",
    "#6B3A28",
    "#FFD257",
    "#7BA7CC",
    "#B39DDB",
    "#90A4AE",
  ];
  // 색상이 지정된 카테고리별 매출 배열
  const coloredCategorySales = categorySales.map((item, index) => ({
    ...item,
    fill: colors[index % colors.length],
  }));
  // responsive를 켜면 차트 폭이 부모 칸 폭을 따라간다
  return (
    <section className="box">
      <h2 className="mb-4 text-2xl">차트</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <h3 className="mb-3 font-semibold">최근 7일 주문 건수</h3>
          {/* data 배열의 한 칸이 막대 하나가 된다 */}
          <BarChart
            responsive
            style={{ width: "100%", height: 300 }}
            data={periodSales}
          >
            <XAxis
              dataKey="sales_date"
              tickLine={false}
              axisLine={false}
              tickFormatter={(date) =>
                new Date(date).toLocaleDateString("ko-KR", {
                  month: "numeric",
                  day: "numeric",
                })
              }
            />
            <YAxis
              width={64}
              tickMargin={10}
              tickLine={false}
              axisLine={false}
              allowDecimals={false}
            />
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <Tooltip
              labelStyle={{ display: "none" }}
              formatter={(value) => [`${value}건`]}
            />
            <Bar dataKey="sales_count" fill="#6DB65B" />
          </BarChart>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">최근 7일 매출 추이</h3>
          {/* dataKey는 배열에서 꺼내 쓸 칸 이름이다 */}
          <LineChart
            responsive
            style={{ width: "100%", height: 300 }}
            data={periodSales}
          >
            <Line
              dataKey="sales_amount"
              stroke="#1F7A4D"
              strokeWidth={2}
              type="monotone"
            />
            <XAxis
              dataKey="sales_date"
              tickLine={false}
              axisLine={false}
              tickFormatter={(date) =>
                new Date(date).toLocaleDateString("ko-KR", {
                  month: "numeric",
                  day: "numeric",
                })
              }
            />
            <YAxis
              width={64}
              tickMargin={10}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => value.toLocaleString("ko-KR")}
            />
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <Tooltip
              labelStyle={{ display: "none" }}
              formatter={(value) => [`${value?.toLocaleString("ko-KR")}원`]}
            />
          </LineChart>
        </div>
        <div>
          <h3 className="mb-3 font-semibold">카테고리별 매출 비율</h3>
          {/* innerRadius를 주면 가운데가 빈 도넛이 된다 */}
          <PieChart responsive style={{ width: "100%", height: 380 }}>
            <Pie
              data={coloredCategorySales}
              dataKey="category_amount"
              nameKey="category"
              innerRadius={50}
              outerRadius={100}
              paddingAngle={2}
            />
            <Tooltip
              labelStyle={{ display: "none" }}
              formatter={(value) => {
                const amount = Number(value);
                const percent =
                  totalAmount > 0 ? (amount / totalAmount) * 100 : 0;
                return `${percent.toFixed(1)}% (${amount?.toLocaleString("ko-KR")}원)`;
              }}
            />
            {/* 노란색, 라임색 글자는 흐려서 이름은 진한 초록으로 적는다 */}
            <Legend
              formatter={(name) => <span className="text-deep">{name}</span>}
            />
          </PieChart>
        </div>
      </div>
    </section>
  );
}
