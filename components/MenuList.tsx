import MenuCard from "./MenuCard";
import type { BadgeRules, Menu } from "@/lib/types";

type MenuListProps = {
    menus: Menu[];
    rules: BadgeRules;
};

export default async function MenuList({ menus, rules }: MenuListProps) {
    return (
        <div>
            {menus.map((menu) => (
                <MenuCard key={menu.id} menu={menu} rules={rules} />
            ))}
        </div>
    );
}
