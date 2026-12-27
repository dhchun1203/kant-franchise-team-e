import CartView from "@/components/CartView";
import { getMenus } from "@/lib/menus";

export default async function CartPage() {
  // DB에서 메뉴 전체를 읽는다.
  const menus = await getMenus();

  return (
    <div>
      <h1>장바구니</h1>
      {/* 메뉴 전체를 넘겨 담은 줄의 이름과 가격을 찾게 한다. */}
      <CartView menus={menus} />
    </div>
  );
}
