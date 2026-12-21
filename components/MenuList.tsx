import MenuCard from "./MenuCard";
import { getMenus } from "@/lib/menus";
import type { Menu } from "@/lib/types";

type MenuListProps = {
  menus: Menu[];
};

export default async function MenuList({ menus }: MenuListProps) {
  return (
    <div>
      {menus.map((menu) => (
        <MenuCard key={menu.id} menu={menu} />
      ))}
    </div>
  );
}
