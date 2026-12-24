"use client";

import { useCart } from "@/context/CartContext";
import { CartItem } from "@/lib/types";

// 테스트 데이터
const testCart: CartItem[] = [
  {
    key: "compose:303762-shot",
    menuId: "compose:303762",
    optionNames: ["샷 추가(+500원)"],
    quantity: 2,
  },
  {
    key: "compose:303762-default",
    menuId: "compose:303762",
    optionNames: [],
    quantity: 1,
  },
];

export default function OrderForm() {
  const cartContext = useCart();
  const cartItems: CartItem[] = cartContext.cart;
  //   const cartCount: number = cartContext.cartCount;
  // 테스트 총 수량
  const cartCount = testCart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <article>
      {testCart.map((item: CartItem) => (
        <div key={item.key}>
          <div>메뉴 이름</div>
          <div>수량 {item.quantity}</div>
          <div>가격 (장바구니에서 넘어오는 데이터 확인) </div>
          {item.optionNames?.map((option) => (
            <div key={option}>
              <div>옵션 {option} </div>
              <div>옵션 가격 (장바구니에서 넘어오는 데이터 확인)</div>
            </div>
          ))}
          <br />
        </div>
      ))}
      <div>전체 아이템 개수 {cartCount}</div>
      <div>전체 가격 (장바구니에서 넘어오는 데이터 확인)</div>
      <div>받는 방법</div>
      <div>결제 수단</div>
      <button>결제하기</button>
    </article>
  );
}
