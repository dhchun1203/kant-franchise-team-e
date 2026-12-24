"use client";

import { placeOrder } from "@/app/orders/actions";
import { useCart } from "@/context/CartContext";
import { CartItem } from "@/lib/types";
import { useActionState } from "react";

// 테스트 데이터
// const testCart: CartItem[] = [
//   {
//     key: "compose:303760-default",
//     menuId: "compose:303760",
//     optionNames: [],
//     quantity: 3,
//   },
// ];

export default function OrderForm() {
  const [state, formAction, pending] = useActionState(placeOrder, "");

  const cartContext = useCart();
  const cartItems: CartItem[] = cartContext.cart;
  const cartCount: number = cartContext.cartCount;
  // 테스트
  // const cartItems: CartItem[] = testCart;
  // const cartCount = testCart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <article>
      {cartContext.cart.map((item: CartItem) => (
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
      <form action={formAction}>
        {/* 장바구니 데이터 전달용 hidden */}
        <input
          type="hidden"
          name="cartItems"
          value={JSON.stringify(cartItems)}
        />
        <button type="submit" disabled={pending}>
          {pending ? "결제 처리 중..." : "결제하기"}
        </button>
        {/* 주문 실패 문구가 나오면 -> 실패 */}
        {typeof state === "string" && <p>{state}</p>}
      </form>
    </article>
  );
}
