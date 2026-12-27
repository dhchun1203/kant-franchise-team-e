import { pool } from "@/lib/db";
import type { CategorySales, OrderSummary, SalesSummary } from "@/lib/types";

// 전체 주문내역 조회 함수 getOrders
export async function getAllOrders(): Promise<OrderSummary[]> {
  const GET_ALL_ORDERS_SQL = `SELECT o.order_id, o.user_id,
    STRING_AGG(CONCAT(oi.order_menu_name, ' ',oi.order_qty, '개'), ',') AS order_summary,
    o.total_price, o.create_at FROM orders AS o
    INNER JOIN order_items AS oi ON o.order_id = oi.order_id
    GROUP BY o.order_id
    ORDER BY o.create_at DESC, o.order_id DESC`;
  const result = await pool.query<OrderSummary>(GET_ALL_ORDERS_SQL);
  return result.rows;
}

// 기간 내 일자별 주문 건수 및 매출액 조회 함수 getSalesByPeriod
export async function getSalesByPeriod(
  startDate: string,
  endDate: string,
): Promise<SalesSummary[]> {
  const GET_SALES_BY_PERIOD_SQL = `SELECT
  COUNT(o.order_id)::integer AS sales_count,
  COALESCE(SUM(o.total_price), 0)::integer AS sales_amount,
  d.sales_date::date AS sales_date
  FROM orders AS o
  RIGHT JOIN GENERATE_SERIES($1::timestamp, $2::timestamp,
  INTERVAL '1 day') AS d(sales_date)
  ON DATE(o.create_at AT TIME ZONE 'Asia/Seoul') = d.sales_date::date
  GROUP BY d.sales_date
  ORDER BY d.sales_date ASC`;
  const result = await pool.query<SalesSummary>(GET_SALES_BY_PERIOD_SQL, [
    startDate,
    endDate,
  ]);
  return result.rows;
}

// 카테고리별 누적 판매량 조회 함수 getSalesByCategory
export async function getSalesByCategory(): Promise<CategorySales[]> {
  const GET_SALES_BY_CATEGORY_SQL = `
  SELECT m.category, COUNT(oi.order_item_id)::integer AS category_count,
  SUM((oi.order_price+COALESCE(op.option_total, 0))*oi.order_qty)::integer AS category_amount
  FROM order_items AS oi
  LEFT JOIN (SELECT order_item_id, SUM(order_option_price * order_option_qty) AS option_total
  FROM order_item_options
  GROUP BY order_item_id) AS op ON oi.order_item_id = op.order_item_id
  LEFT JOIN menus AS m ON oi.order_menu_id = m.id
  GROUP BY m.category
  ORDER BY category_amount DESC`;

  const result = await pool.query<CategorySales>(GET_SALES_BY_CATEGORY_SQL);
  return result.rows;
}
