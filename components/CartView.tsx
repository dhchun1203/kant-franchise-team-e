"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { calcCartTotal, calcUnit } from "@/lib/nutrition";
import { Menu } from "@/lib/types";

// 장바구니: 줄마다 수량을 바꾸고, 전체 합계를 보여 준다.

// 부모가 넘겨주는 props의 모양
type CartViewProps = {
  menus: Menu[];
};

export default function CartView({ menus }: CartViewProps) {
  // Context에서 필요한 값과 함수만 꺼낸다.
  const { ready, cart, changeQuantity, removeFromCart } = useCart();

  // 브라우저 저장값을 다 꺼내기 전에는 잠깐 기다린다.
  if (!ready) {
    return <p>불러오는 중...</p>;
  }

  // 비었으면 안내만 보여 준다.
  if (cart.length === 0) {
    return <p>장바구니가 비었어요.</p>;
  }

  // 장바구니 전체 합계
  const total = calcCartTotal(cart, menus);

  return (
    <div>
      {/* 왼쪽: 담은 줄 목록 */}
      <ul>
        {/* 담은 줄마다 하나씩 그린다. */}
        {cart.map((item) => {
          // 담은 id로 메뉴 정보를 찾는다
          const menu = menus.find((m) => m.id === item.menuId);
          // DB에서 메뉴가 사라졌으면 그 줄은 건너뛴다.
          if (!menu) {
            return null;
          }
          // 옵션까지 더한 한 개의 값
          const unit = calcUnit(menu, item.optionNames);
          return (
            <li key={item.key}>
              <div>
                <p>{menu.brand}</p>
                <p>{menu.name}</p>
                <p>
                  {item.optionNames.length > 0
                    ? item.optionNames.join(", ")
                    : "옵션 없음"}
                </p>
                <p>
                  한 개 {unit.price.toLocaleString("ko-KR")}원 /{" "}
                  {Math.round(unit.calories)} kcal
                </p>
              </div>
              <div>
                {/* 수량 1 줄이기. 0이 되면 줄이 지워진다 */}
                <button
                  onClick={() => changeQuantity(item.key, item.quantity - 1)}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                {/* 수량 1 늘리기. */}
                <button
                  onClick={() => changeQuantity(item.key, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              {/* 한 개 가격 x 수량 */}
              <p>{(unit.price * item.quantity).toLocaleString("ko-KR")}원</p>
              {/* 이 줄을 지운다 */}
              <button onClick={() => removeFromCart(item.key)}>삭제</button>
            </li>
          );
        })}
      </ul>

      {/* 오른쪽 : 합계 */}
      <div>
        <p>총 결제 금액</p>
        <p>{total.price.toLocaleString("ko-KR")}원</p>
        {/* 주문서로 이동. 로그인하지 않았으면 로그인 화면으로 간다 */}
        <Link href="/orders/new">주문하기</Link>
      </div>
    </div>
  );
}
