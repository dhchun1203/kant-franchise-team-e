"use server";

import { requireLogin } from "@/lib/auth";
import { createOrder } from "@/lib/order";
import type { CartItem } from "@/lib/types";
import { redirect } from "next/navigation";

export async function placeOrder(
  _prev: number | string,
  formData: FormData,
): Promise<number | string> {
  // 로그인 회원 ID 가져오기
  const userId = await requireLogin();

  // try 블록 밖에서도 사용하기 위해 선언(redirect 활용 위해)
  let orderId: number;

  // try~catch문으로 주문 저장
  try {
    // 전달된 장바구니 데이터를 배열로 복원
    const cartItems: CartItem[] = JSON.parse(String(formData.get("cartItems")));
    orderId = await createOrder(userId, cartItems);
  } catch (error) {
    console.error(error);
    return "주문에 실패했습니다.";
  }

  redirect(`/orders/${orderId}?completed=true`);
}
