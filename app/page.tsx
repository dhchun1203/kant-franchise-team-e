import Header from "@/components/Header";
import MenuList from "@/components/MenuList";
import { getBadgeRules, getMenus } from "@/lib/menus";

export default async function Home() {
  const menus = await getMenus();
  const rules = await getBadgeRules();

  return (
    <div>
      <Header />
      <MenuList menus={menus} rules={rules} />
    </div>
  );
}
