"use server";

import { requireLogin } from "@/lib/auth";
import { createOrder } from "@/lib/order";
import type { CartItem } from "@/lib/types";

export async function placeOrder(
  _prev: number | string,
  formData: FormData,
): Promise<number | string> {
  // 로그인 회원 ID 가져오기
  const userId = await requireLogin();

  // try~catch문으로 주문 저장
  try {
    // 전달된 장바구니 데이터를 배열로 복원
    const cartItems: CartItem[] = JSON.parse(String(formData.get("cartItems")));
    // 저장에 성공하면 주문번호를 돌려준다. (장바구니 비우기와 화면 이동은 OrderForm에서 한다)
    return await createOrder(userId, cartItems);
  } catch (error) {
    console.error(error);
    return "주문에 실패했습니다.";
  }
}
