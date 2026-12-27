// 메뉴 상세(/menus/[id]). 주소의 id로 DB에서 메뉴 하나를 읽는다.
import Link from "next/link";
import { notFound } from "next/navigation";
import MenuDetail from "@/components/MenuDetail";
import { getBadgeRules, getMenuById } from "@/lib/menus";

// params에 주소의 [id] 값이 들어 있다
export default async function MenuPage({ params }: PageProps<"/menus/[id]">) {
  // params는 Promise라서 await로 꺼낸다.
  const { id } = await params;

  // 주소에 넣을 때 바꿔 둔 글자(encodeURIComponent()로 변환했던 특수문자들)를 원래 글자(:)로 되돌린다.
  const menu = await getMenuById(decodeURIComponent(id));
  // 없는 메뉴면 not-found(404) 화면을 보여준다.
  if (!menu) {
    notFound();
  }
  // DB에서 배지 기준을 읽는다
  const rules = await getBadgeRules();

  return (
    <div>
      {/* 목록으로 돌아가는 링크. &larr; : 왼쪽 화살표 */}
      <Link href="/" className="nav-link mb-2 -ml-3">
        &larr; 메뉴 목록
      </Link>
      {/* 옵션을 고르는 부분은 브라우저 컴포넌트에 맡긴다 */}
      <MenuDetail menu={menu} rules={rules} />
    </div>
  );
}
