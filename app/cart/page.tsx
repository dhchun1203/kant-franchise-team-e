// 장바구니(/cart). 메뉴 값은 DB에서, 담은 줄은 브라우저에서 가져와 CartView가 합친다.
import CartView from "@/components/CartView";
import { getMenus } from "@/lib/menus";

export default async function CartPage() {
  // DB에서 메뉴 전체를 읽는다
  const menus = await getMenus();

  return (
    <div>
      <h1 className="page-title">장바구니</h1>
      {/* 메뉴 전체를 넘겨 담은 줄의 이름과 가격을 찾게 한다 */}
      <CartView menus={menus} />
    </div>
  );
}
