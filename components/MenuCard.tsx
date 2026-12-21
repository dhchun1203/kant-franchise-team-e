import Badges from "@/components/Badges";
import { getBadges } from "@/lib/nutrition";
import type { BadgeRules, Menu } from "@/lib/types";

type MenuCardProps = {
    menu: Menu;
    rules: BadgeRules;
};

export default function MenuCard({ menu, rules }: MenuCardProps) {
    const badges = getBadges(menu, rules);
    return (
        // 사진, 브랜드, 이름, 가격, 열량 표시
        <article>
            <img
                width={300}
                height={300}
                src={menu.image_url}
                alt={`${menu.name}사진`}
            />
            <p>{menu.brand}</p>
            <p>{menu.name}</p>
            {/* 가격, 열량 천단위 콤마, 소수점 1자리 : toLocaleString() */}
            <p>{menu.price.toLocaleString("ko-KR")}원</p>
            <p>
                {menu.calories.toLocaleString("ko-KR", {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1,
                })}
                kcal
            </p>
            <Badges badges={badges} />
        </article>
    );
}
