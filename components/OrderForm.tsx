"use client";

import { placeOrder } from "@/app/orders/actions";
import { useCart } from "@/context/CartContext";
import { calcCartTotal, calcUnit } from "@/lib/nutrition";
import type { Menu } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useState, useActionState } from "react";

// 부모 페이지로부터 전달받을 props의 타입
type OrderFormProps = {
  menus: Menu[];
};

export default function OrderForm({ menus }: OrderFormProps) {
  const router = useRouter();
  const { ready, cart, cartCount, clearCart } = useCart();
  // 주문이 끝났는지. 장바구니를 비우는 순간 같이 바꾼다.
  const [isOrdered, setIsOrdered] = useState(false);

  // 결제하기를 누르면 실행된다.
  async function submitOrder(prev: number | string, formData: FormData) {
    const result = await placeOrder(prev, formData);

    // 숫자(주문번호)가 오면 성공 -> 장바구니를 비우고 주문 상세로 이동
    if (typeof result === "number") {
      clearCart();
      setIsOrdered(true);
      // push가 아니라 replace: 뒤로 가기를 눌러도 끝난 주문서로 돌아오지 않는다.
      router.replace(`/orders/${result}?completed=true`);
    }
    return result;
  }

  const [state, formAction, pending] = useActionState(submitOrder, "");

  // 주문 성공 후 이동하는 동안 보여 준다. (장바구니를 비워서 아래 빈 화면이 잠깐 나오는 것을 막는다)
  if (isOrdered) {
    return <p>주문 상세로 이동 중...</p>;
  }

  // 브라우저에 저장된 장바구니를 다 꺼내기 전에는 기다린다.
  if (!ready) {
    return <p>불러오는 중...</p>;
  }

  if (cart.length === 0) {
    return <p>주문할 메뉴가 없어요. 장바구니에 먼저 담아 주세요.</p>;
  }

  // 장바구니 전체 합계
  const total = calcCartTotal(cart, menus);

  return (
    <article className="box max-w-md flex flex-col gap-3">
      {cart.map((item) => {
        // 담은 id로 메뉴 정보를 찾는다.
        const menu = menus.find((m) => m.id === item.menuId);
        // DB에서 메뉴가 사라졌으면 그 줄은 건너뛴다.
        if (!menu) {
          return null;
        }
        // 옵션까지 더한 한 개의 값
        const unit = calcUnit(menu, item.optionNames);

        return (
          <div key={item.key} className="border-b border-line pb-3">
            <p className="font-semibold">{menu.name}</p>
            <p className="text-sm">
              {item.optionNames.length > 0
                ? item.optionNames.join(", ")
                : "옵션 없음"}
            </p>
            <p className="text-sm">수량 {item.quantity}개</p>
            {/* 한 개 가격 x 수량 */}
            <p>{(unit.price * item.quantity).toLocaleString("ko-KR")}원</p>
          </div>
        );
      })}

      <p>총 수량 {cartCount}개</p>
      <p className="text-xl font-bold">
        총 결제금액 {total.price.toLocaleString("ko-KR")}원
      </p>

      <form action={formAction}>
        {/* 장바구니 데이터 전달용 hidden */}
        <input type="hidden" name="cartItems" value={JSON.stringify(cart)} />
        <button type="submit" className="btn-main w-full" disabled={pending}>
          {pending ? "결제 처리 중..." : "결제하기"}
        </button>
        {/* 주문 실패 문구가 있을 때만 출력 */}
        {state && <p className="text-bacon text-sm mt-2">{state}</p>}
      </form>
    </article>
  );
}
