// 관리자 메뉴 수정 페이지(/admin/menus/[id])

import Link from "next/link";
import { notFound } from "next/navigation";
import AdminOnly from "@/components/admin/AdminOnly";
import MenuEditor from "@/components/admin/MenuEditor";
import { getMenuById } from "@/lib/menus";
import DeleteMenuButton from "@/components/admin/DeleteMenuButton";

// params에 주소의 [id] 값이 들어 있다.
export default async function AdminMenuPage({
  params,
}: PageProps<"/admin/menus/[id]">) {
  // params는 Promise라서 await으로 꺼낸다.
  const { id } = await params;
  // 주소용으로 바꿔 둔 글자(%3A)를 원래 글자(:)로 되돌려 메뉴 하나를 읽는다.
  const menu = await getMenuById(decodeURIComponent(id));
  // 없는 메뉴면 404 화면을 보여준다.
  if (!menu) {
    notFound();
  }

  return (
    <div>
      {/* 관리자 페이지로 돌아가는 링크. &larr;는 왼쪽 화살표 */}
      <Link href="/admin" className="nav-link -ml-3">
        &larr; 관리자
      </Link>
      <h1 className="page-title mt-1">메뉴 수정</h1>
      {/* 주소를 직접 쳐서 들어와도 관리자에게만 폼이 보인다. */}
      <AdminOnly>
        <MenuEditor menu={menu} />
        {/* 삭제 버튼은 저장 버튼과 떨어뜨려 폼 아래에 둔다. */}
        <DeleteMenuButton id={menu.id} name={menu.name} />
      </AdminOnly>
    </div>
  );
}
