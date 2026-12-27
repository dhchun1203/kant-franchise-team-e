import Link from "next/link";
import Badges from "@/components/Badges";
import { getBadges } from "@/lib/nutrition";
import type { BadgeRules, Menu } from "@/lib/types";

// 부모가 넘겨주는 props의 모양
type MenuCardProps = {
  menu: Menu;
  rules: BadgeRules;
};

// 메뉴 한 개를 보여 주는 카드
export default function MenuCard({ menu, rules }: MenuCardProps) {
  // getBadges(menu, rules): 이 메뉴가 받을 배지 이름 배열을 리턴하는 함수
  const badges = getBadges(menu, rules);

  // id 값에 ":" 과 같은 특수문자가 있어서 주소에 넣을 때 encodeURIComponent로 안전하게 바꾼다.
  const href = "/menus/" + encodeURIComponent(menu.id);

  return (
    // 사진, 브랜드, 이름, 가격, 열량 표시
    <Link href={href} className="group flex flex-col gap-1">
      <img
        width={300}
        height={300}
        src={menu.image_url}
        alt={`${menu.name}사진`}
        className="mb-2 aspect-square w-full rounded-2xl border border-line bg-white object-contain p-3 group-hover:border-brand"
      />
      <p className="text-sm">{menu.brand}</p>
      <p className="font-semibold leading-snug group-hover:underline">
        {menu.name}
      </p>
      {/* 가격, 열량 천단위 콤마, 소수점 1자리 : toLocaleString() */}
      <p className="font-display text-xl text-brand">
        {menu.price.toLocaleString("ko-KR")}원
      </p>
      <p className="mb-1 text-sm">
        {menu.calories.toLocaleString("ko-KR", {
          minimumFractionDigits: 1,
          maximumFractionDigits: 1,
        })}
        kcal
      </p>
      {/* 품절일 때만 보인다 */}
      {menu.sold_out && <p className="font-semibold text-bacon">품절</p>}
      {/* 배지 표시 */}
      <Badges badges={badges} />
    </Link>
  );
}
