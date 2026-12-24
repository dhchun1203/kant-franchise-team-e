// 새 주문 페이지(장바구니에 담은 메뉴들을 주문 결제)
import { getCurrentUserId } from "@/lib/auth";
import { requireLogin } from "@/lib/auth";
import { useCart } from "@/context/CartContext";
import { OrderItem } from "@/lib/types";
import OrderForm from "@/components/OrderForm";

export default async function NewOrderPage() {
  await requireLogin();
  return (
    <div>
      <h1>새 주문 페이지</h1>
      <p>장바구니에서 주문하기 버튼 클릭시 이곳으로 이동</p>
      <OrderForm />
    </div>
  );
}
