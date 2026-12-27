import type { OrderDetailRow } from "@/lib/types";

// 부모 페이지로부터 전달받을 props의 타입
type OrderDetailProps = {
  id: string;
  completed: boolean;
  orderRows: OrderDetailRow[];
};

// 화면에 보여 줄 주문 메뉴 하나
type OrderedMenu = {
  id: number;
  name: string;
  // 옵션까지 더한 한 개 가격
  unitPrice: number;
  quantity: number;
  optionNames: string[];
};

// 조회 결과는 옵션마다 한 줄이라, 옵션이 2개면 같은 메뉴가 2줄로 온다.
// order_item_id가 같은 줄끼리 모아 메뉴 하나로 만든다.
function groupByMenu(orderRows: OrderDetailRow[]): OrderedMenu[] {
  const orderedMenus: OrderedMenu[] = [];

  for (const row of orderRows) {
    // 이미 만든 메뉴가 있는지 찾는다.
    let menu = orderedMenus.find((m) => m.id === row.order_item_id);

    // 처음 나온 메뉴면 새로 만든다.
    if (!menu) {
      menu = {
        id: row.order_item_id,
        name: row.order_menu_name,
        unitPrice: row.order_price,
        quantity: row.order_qty,
        optionNames: [],
      };
      orderedMenus.push(menu);
    }

    // 옵션이 있는 줄이면 이름과 가격을 더한다. (옵션이 없으면 null)
    if (row.order_option_name !== null) {
      menu.optionNames.push(row.order_option_name);
      menu.unitPrice += row.order_option_price ?? 0;
    }
  }

  return orderedMenus;
}

export default function OrderDetail({
  id,
  completed,
  orderRows,
}: OrderDetailProps) {
  const orderedMenus = groupByMenu(orderRows);
  const totalQuantity = orderedMenus.reduce(
    (sum, menu) => sum + menu.quantity,
    0,
  );

  return (
    <div className="box max-w-md flex flex-col gap-3">
      {/* 결제 직후에만 주문 완료 메시지 출력 */}
      {completed && (
        <div>
          <h3 className="text-lg font-bold">주문이 완료되었습니다.</h3>
        </div>
      )}

      <h2 className="text-xl font-bold">주문 상세내역</h2>
      <h3 className="text-sm">주문번호 : {id}</h3>

      {/* 주문 메뉴별 출력 */}
      {orderedMenus.map((menu) => (
        <div key={menu.id} className="border-b border-line pb-3">
          <p className="font-semibold">{menu.name}</p>
          <p className="text-sm">
            {menu.optionNames.length > 0
              ? menu.optionNames.join(", ")
              : "옵션 없음"}
          </p>
          <p className="text-sm">수량 {menu.quantity}개</p>
          {/* 한 개 가격 x 수량 */}
          <p>{(menu.unitPrice * menu.quantity).toLocaleString("ko-KR")}원</p>
        </div>
      ))}

      <p>총 수량 {totalQuantity}개</p>

      {/* 전체 결제금액은 반복문 밖에서 한 번만 출력 */}
      <p className="text-xl font-bold">
        총 결제금액 {orderRows[0].total_price.toLocaleString("ko-KR")}원
      </p>
    </div>
  );
}
