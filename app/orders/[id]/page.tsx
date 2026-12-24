// 기존 주문 조회 페이지

import { pool } from "@/lib/db";

const TEST_SQL = `SELECT
  o.order_id,
  o.total_price,
  oi.order_item_id,
  oi.order_menu_name,
  oi.order_price,
  oi.order_qty,
  op.order_item_option_id,
  op.order_option_name,
  op.order_option_price,
  op.order_option_qty FROM orders AS O
INNER JOIN order_items AS oi ON o.order_id = oi.order_id
LEFT JOIN order_item_options AS op ON oi.order_item_id = op.order_item_id WHERE o.order_id=$1`;

export default async function OrderPage({ params }: PageProps<"/orders/[id]">) {
  const { id } = await params;
  const orderTable = await pool.query(TEST_SQL, [id]);
  return (
    <div>
      <h1>주문확인 페이지</h1>
      <h2>주문번호 : {id}</h2>
      {orderTable.rows.map((row) => (
        <div key={row.order_item_option_id ?? row.order_item_id}>
          <p>{row.order_menu_name}</p>
          <p>{row.order_price}원</p>
          <p>{row.order_option_name}</p>
          <p>{row.total_price}</p>
        </div>
      ))}
    </div>
  );
}
