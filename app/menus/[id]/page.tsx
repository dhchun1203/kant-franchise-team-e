// 메뉴 상세(/menus/[id]). 주소의 id로 DB에서 메뉴 하나를 읽는다.
import MenuDetail from "@/components/MenuDetail";
import { getBadgeRules, getMenuById } from "@/lib/menus";
import Link from "next/link";
import { notFound } from "next/navigation";

// params 에 주소의 [id] 값이 들어 있다.
export default async function MenuPage({ params }: PageProps<"/menus/[id]">) {
  // params는 Promise 라서 await 으로 꺼내야 한다.
  const { id } = await params;

  // 주소에 넣을 때 바꿔 둔 글자(encodeURIComponent()로 변환했던 특수문자들)를 원래 글자(:)로 되돌린다.
  const menu = await getMenuById(decodeURIComponent(id));
  // 없는 메뉴면 not-found(404) 화면을 보여준다.
  if (!menu) {
    notFound();
  }
  // DB 에서 배지 기준을 읽어온다.
  const rules = await getBadgeRules();

  return (
    <div>
      {/* 목록으로 들어가는 링크. &larr : 왼쪽 화살표 */}
      <Link href="/">&larr; 메뉴 목록</Link>
      {/* 상세페이지 컴포넌트 */}
      <MenuDetail menu={menu} rules={rules} />
    </div>
  );
}
