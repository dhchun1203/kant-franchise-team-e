import Badges from "@/components/Badges";
import { getBadges } from "@/lib/nutrition";
import type { BadgeRules, Menu } from "@/lib/types";
import Link from "next/link";

type MenuCardProps = {
  menu: Menu;
  rules: BadgeRules;
};

export default function MenuCard({ menu, rules }: MenuCardProps) {
  // getBadges(menu, rules): 이 메뉴가 받을 배지 이름 배열을 리턴하는 함수
  const badges = getBadges(menu, rules);

  // id 값에 ":" 과 같은 특수문자가 있어서 주소에 넣을 때 encodeURIComponent로 안전하게 바꾼다.
  const href = "/menus/" + encodeURIComponent(menu.id);

  return (
    // 사진, 브랜드, 이름, 가격, 열량 표시
    <Link href={href}>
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
      {/* 품절일 때만 보인다. */}
      {menu.sold_out && <p>품절</p>}
    </Link>
  );
}
