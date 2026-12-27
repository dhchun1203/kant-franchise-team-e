// 새 주문 페이지(장바구니에 담은 메뉴들을 주문 결제)
import { requireLogin } from "@/lib/auth";
import { getMenus } from "@/lib/menus";
import OrderForm from "@/components/OrderForm";

export default async function NewOrderPage() {
  // 로그인 확인
  await requireLogin();

  // 장바구니에는 메뉴 id만 있어서, 이름과 가격을 찾을 메뉴 전체를 읽는다.
  const menus = await getMenus();

  return (
    <div>
      <h1 className="page-title">주문서</h1>
      <OrderForm menus={menus} />
    </div>
  );
}
