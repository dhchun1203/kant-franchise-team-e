import Hero from "@/components/Hero";
import MenuList from "@/components/MenuList";
import { getBadgeRules, getMenus } from "@/lib/menus";

// 메인 화면(/)
export default async function Home() {
  // DB에서 메뉴 전체를 읽는다
  const menus = await getMenus();
  // DB에서 배지 기준을 읽는다
  const rules = await getBadgeRules();

  return (
    <div>
      {/* 맨 위 배너 */}
      <Hero />
      {/* 읽은 값을 목록 컴포넌트에 props로 넘긴다 */}
      <MenuList menus={menus} rules={rules} />
    </div>
  );
}
