import MenuList from "@/components/MenuList";
import { getMenus } from "@/lib/menus";

export default async function Home() {
  const menus = await getMenus();

  return (
    <div>
      <MenuList menus={menus} />
    </div>
  );
}
