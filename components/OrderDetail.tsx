import type { OrderDetailRow } from "@/lib/types";

// 부모 페이지로부터 전달받을 props의 타입
type OrderDetailProps = {
  id: string;
  completed: boolean;
  orderRows: OrderDetailRow[];
};

export default function OrderDetail({
  id,
  completed,
  orderRows,
}: OrderDetailProps) {
  return (
    <div>
      {/* 결제 직후에만 주문 완료 메시지 출력 */}
      {completed && (
        <div>
          <h3>주문이 완료되었습니다.</h3>
        </div>
      )}

      <h2>주문 상세내역</h2>
      <h3>주문번호 : {id}</h3>

      {/* 주문 메뉴별 출력 */}
      {orderRows.map((row) => (
        <div key={`${row.order_item_id}-${row.order_item_option_id}`}>
          <p>{row.order_menu_name}</p>
          <p>가격 : {row.order_price}원</p>
          <p>수량 : {row.order_qty}</p>
          <div>
            {row.order_option_name && <p>옵션 :{row.order_option_name}</p>}
          </div>
          {row.order_option_price && <p>옵션 가격 :{row.order_option_price}</p>}
        </div>
      ))}

      <p>
        총 수량: {orderRows.reduce((sum, order) => sum + order.order_qty, 0)}개
      </p>

      {/* 전체 결제금액은 반복문 밖에서 한 번만 출력 */}
      <p>총 결제금액: {orderRows[0]?.total_price}원</p>
    </div>
  );
}
