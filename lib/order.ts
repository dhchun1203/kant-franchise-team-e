import { pool } from "./db";
import type { CartItem } from "./types";
import { getMenuById } from "./menus";

// 옵션 이름으로 옵션 가격 조회하는 함수
export async function getOptionPriceByName(optionName: string) {
  const GET_OP_PRICE_BY_NAME_SQL = `SELECT price FROM options WHERE name = $1`;
  const result = await pool.query<{ price: number }>(GET_OP_PRICE_BY_NAME_SQL, [
    optionName,
  ]);
  return result.rows[0]?.price;
}

// 주문 정보 저장 함수
export async function createOrder(userId: number, cartItems: CartItem[]) {
  // 1. 메뉴 이름과 가격 가져오기
  cartItems.map;
  const menuName = await getMenuById.rows.name;
  const menuPrice = await getMenuById.rows.price;

  // 2. 옵션 가격 가져오기

  // 3. 총 결제금액 계산

  // 4. orders 테이블에 저장

  // 5. order_items 테이블에 저장

  // 6. order_item_options 테이블에 저장

  // 7. 주문번호 반환
  const GET_ORDER_ID_SQL = `SELECT order_id FROM orders WHERE user_id = $1 ORDER BY DESC order_id`;
  const orderId = await pool.query<number>(GET_ORDER_ID_SQL, [userId]);
  return orderId.rows[0];
}
