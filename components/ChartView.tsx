"use client";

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
  // 카테고리 색상 배열
  const colors = [
    "#4C956C",
    "#7BA7CC",
    "#E9B872",
    "#B39DDB",
    "#E5989B",
    "#87C9C3",
    "#8D6E63",
    "#F4845F",
    "#5C6BC0",
    "#A3B18A",
    "#90A4AE",
  ];
  // 색상이 지정된 카테고리별 매출 배열
  const coloredCategorySales = categorySales.map((item, index) => ({
    ...item,
    fill: colors[index % colors.length],
  }));
  return (
    <div>
      <h2>차트</h2>
      <div>
        <h3>최근 7일 주문 건수</h3>
        <BarChart width={500} height={300} data={periodSales}>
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
            width={100}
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
          <Bar dataKey="sales_count" fill="#82ca9d" />
        </BarChart>
      </div>
      <div>
        <h3>최근 7일 매출 추이</h3>
        <LineChart width={500} height={300} data={periodSales}>
          <Line
            dataKey="sales_amount"
            stroke="#82ca9d"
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
            width={100}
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
        <h3>카테고리별 매출 비율</h3>
        <PieChart width={500} height={300}>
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
          <Legend />
        </PieChart>
      </div>
    </div>
  );
}
