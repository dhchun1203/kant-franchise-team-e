import { pool } from "./db";
import type { CartItem, MyOrder, OrderDetailRow, Total } from "./types";
import { getMenuById, getMenus } from "./menus";
import { calcCartTotal } from "./nutrition";

// 주문 정보 DB 저장 함수 createOrder

export async function createOrder(
  userId: number,
  cartItems: CartItem[],
): Promise<number> {
  // 빈 장바구니 주문 방지
  if (cartItems.length === 0) {
    throw new Error("장바구니가 비어 있습니다.");
  }

  const orderMenus = await Promise.all(
    cartItems.map(async (item) => {
      // 음수, 0개 주문 등 방지
      if (!Number.isInteger(item.quantity) || item.quantity < 1) {
        throw new Error("올바르지 않은 주문 수량입니다.");
      }

      // 메뉴 이름과 가격 가져오기
      const menuInfo = await getMenuById(item.menuId);

      // 메뉴 존재 여부, 품절여부 확인

      if (!menuInfo) {
        throw new Error("메뉴가 존재하지 않습니다.");
      }

      if (menuInfo.sold_out) {
        throw new Error("품절된 메뉴입니다.");
      }

      const menuName = menuInfo.name;
      const menuPrice = menuInfo.price;

      // 선택가능한 옵션인지 검증
      if (
        item.optionNames.some(
          (name) => !menuInfo.options.some((option) => option.name === name),
        )
      ) {
        throw new Error("선택할 수 없는 옵션입니다.");
      }

      // 선택 옵션 이름 및 가격 가져오기
      const selectedOptions = menuInfo.options
        .filter((option) => item.optionNames.includes(option.name))
        .map((option) => {
          return {
            optionName: option.name,
            optionPrice: option.price,
          };
        });

      // 각 항목별 가격 계산하기

      // 옵션 전체 합산 가격
      const optionsTotal = selectedOptions.reduce(
        (sum, option) => sum + option.optionPrice,
        0,
      );

      // 유닛 가격 = 메뉴 가격 + 옵션 전체 가격
      const unitPrice = menuPrice + optionsTotal;

      // 중간합계 가격 = 유닛 가격 * 수량
      const subTotal = unitPrice * item.quantity;

      return {
        menuId: item.menuId,
        menuName,
        menuPrice,
        quantity: item.quantity,
        selectedOptions,
        subTotal,
      };
    }),
  );

  // 총 결제금액 계산
  const totalPrice = orderMenus.reduce((sum, menu) => {
    return sum + menu.subTotal;
  }, 0);

  // orders 테이블에 저장(user_id, total_price)
  const ORDERS_INSERT_SQL = `INSERT INTO orders (user_id, total_price) VALUES ($1, $2) RETURNING order_id`;

  // order_items 테이블에 저장(order_id, order_menu_id, order_menu_name, order_qty, order_price)
  const ORDER_ITEMS_INSERT_SQL = `
  INSERT INTO order_items (order_id, order_menu_id, order_menu_name, order_qty, order_price) VALUES ($1, $2, $3, $4, $5) 
  RETURNING order_item_id
  `;

  // order_item_options 테이블에 저장(order_item_id, order_option_name, order_option_price)
  const ORDER_ITEM_OPTIONS_SQL = `INSERT INTO order_item_options (order_item_id, order_option_name, order_option_price)
    VALUES ($1, $2, $3)`;

  // 세 테이블 저장을 한 묶음(트랜잭션)으로 처리한다.
  // 묶음은 같은 연결에서만 되기 때문에 pool에서 연결 하나를 빌려 끝까지 쓴다.
  const client = await pool.connect();

  try {
    // 묶음 시작
    await client.query("BEGIN");

    const ordersResult = await client.query<{ order_id: number }>(
      ORDERS_INSERT_SQL,
      [userId, totalPrice],
    );
    const orderId = ordersResult.rows[0].order_id;

    for (const menu of orderMenus) {
      // 주문 메뉴 하나씩 저장
      const orderItemsResult = await client.query<{ order_item_id: number }>(
        ORDER_ITEMS_INSERT_SQL,
        [orderId, menu.menuId, menu.menuName, menu.quantity, menu.menuPrice],
      );

      // 생성된 주문 아이템 번호 저장
      const orderItemId = orderItemsResult.rows[0].order_item_id;

      for (const item of menu.selectedOptions) {
        await client.query(ORDER_ITEM_OPTIONS_SQL, [
          orderItemId,
          item.optionName,
          item.optionPrice,
        ]);
      }
    }

    // 모두 성공했으면 확정
    await client.query("COMMIT");

    // 주문 Id 반환
    return orderId;
  } catch (error) {
    // 하나라도 실패하면 이 주문에서 저장한 것을 모두 취소
    await client.query("ROLLBACK");
    throw error;
  } finally {
    // 빌린 연결을 돌려준다
    client.release();
  }
}

// 주문 상세 내역 조회 함수 getOrderById

export async function getOrderById(orderId: string, userId: number) {
  const GET_ORDER_DETAIL_SQL = `SELECT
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
  LEFT JOIN order_item_options AS op ON oi.order_item_id = op.order_item_id WHERE o.order_id=$1 AND o.user_id=$2
  ORDER BY oi.order_item_id, op.order_item_option_id`;

  const result = await pool.query<OrderDetailRow>(GET_ORDER_DETAIL_SQL, [
    orderId,
    userId,
  ]);

  return result.rows;
}

// 내 주문 목록 조회 함수 getMyOrders(최근 주문이 위로)
export async function getMyOrders(userId: number): Promise<MyOrder[]> {
  // 이 회원의 주문을 최근 순서로 읽는다.
  const orderResult = await pool.query(
    `SELECT order_id AS "orderId", total_price AS "totalPrice", create_at AS "createdAt"
     FROM orders WHERE user_id = $1 ORDER BY create_at DESC`,
    [userId],
  );

  // 주문 번호만 모은다.
  const orderIds = orderResult.rows.map((row) => row.orderId);

  // 내 주문들의 메뉴를 한 번에 읽는다. ANY($1)은 "배열 안의 값 중 하나"라는 의미
  // ARRAY(SELECT ...)는 그 메뉴의 옵션 이름들을 배열 하나로 모은다.
  const lineResult = await pool.query(
    `SELECT oi.order_id AS "orderId", oi.order_menu_name AS "menuName", oi.order_qty AS quantity,
       ARRAY(
         SELECT op.order_option_name FROM order_item_options AS op
         WHERE op.order_item_id = oi.order_item_id ORDER BY op.order_item_option_id
       ) AS "optionNames"
     FROM order_items AS oi WHERE oi.order_id = ANY($1) ORDER BY oi.order_item_id`,
    [orderIds],
  );

  // 주문마다 자기 메뉴만 골라 붙인다
  return orderResult.rows.map((row) => ({
    ...row,
    lines: lineResult.rows.filter((line) => line.orderId === row.orderId),
  }));
}

// 오늘 주문한 양 합계 함수 getTodayTotal

export async function getTodayTotal(userId: number): Promise<Total> {
  // 오늘(한국 날짜) 주문한 메뉴를 장바구니 한 줄(CartItem)과 같은 모양으로 읽는다
  const result = await pool.query<CartItem>(
    `SELECT oi.order_item_id::text AS key, oi.order_menu_id AS "menuId", oi.order_qty AS quantity,
       ARRAY(
         SELECT op.order_option_name FROM order_item_options AS op
         WHERE op.order_item_id = oi.order_item_id ORDER BY op.order_item_option_id
       ) AS "optionNames"
     FROM order_items AS oi
     JOIN orders AS o ON o.order_id = oi.order_id
     WHERE o.user_id = $1
       AND (o.create_at AT TIME ZONE 'Asia/Seoul')::date = (now() AT TIME ZONE 'Asia/Seoul')::date`,
    [userId],
  );
  // 모양이 같으니 장바구니 합계 함수를 그대로 쓴다
  return calcCartTotal(result.rows, await getMenus());
}
