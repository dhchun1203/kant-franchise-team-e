// 브라우저에서 움직이는 컴포넌트라는 표시
"use client";

// 장바구니 개수는 브라우저(localStorage)에 있어서 이 작은 부분만 Client Component로 둔다.
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartLink() {
  // 담긴 총 개수를 꺼낸다
  const { cartCount } = useCart();
  return <Link href="/cart">장바구니({cartCount})</Link>;
}
