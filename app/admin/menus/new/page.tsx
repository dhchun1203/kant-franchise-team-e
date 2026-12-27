// 관리자 메뉴 등록 페이지(/admin/menus/new)
import Link from "next/link";
import AdminOnly from "@/components/admin/AdminOnly";
import MenuCreateForm from "@/components/admin/MenuCreateForm";
import { getMenus } from "@/lib/menus";

export default async function NewMenuPage() {
  // 추천 목록에 쓸 브랜드와 분류를 얻으려고 메뉴를 읽는다.
  const menus = await getMenus();
  // Set은 겹치는 값을 하나로 줄인다. 다시 배열로 바꿔서 넘긴다.
  const brands = [...new Set(menus.map((menu) => menu.brand))];
  const categories = [...new Set(menus.map((menu) => menu.category))];

  return (
    <div>
      {/* 관리자 페이지로 돌아가는 링크 */}
      <Link href="/admin" className="nav-link -ml-3">
        &larr; 관리자
      </Link>
      <h1 className="page-title mt-1">메뉴 등록</h1>
      {/* 관리자에게만 폼을 보여준다. */}
      <AdminOnly>
        <MenuCreateForm brands={brands} categories={categories} />
      </AdminOnly>
    </div>
  );
}
