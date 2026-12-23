// 브라우저에서 움직이는 컴포넌트라는 표시
"use client";

// 메뉴 상세: 옵션을 고를 때마다 가격, 영양, 배지를 다시 계산한다.
import { useState } from "react";
import Badges from "@/components/Badges";
import NutritionTable from "@/components/NutritionTable";
import { calcUnit, getBadges } from "@/lib/nutrition";
import type { BadgeRules, Menu } from "@/lib/types";

// 부모가 넘겨주는 props의 모양
type MenuDetailProps = {
  menu: Menu;
  rules: BadgeRules;
};

export default function MenuDetail({ menu, rules }: MenuDetailProps) {
  // 이 화면에서만 쓰는 상태: 고른 옵션 이름들
  const [optionNames, setOptionNames] = useState<string[]>([]);

  // 상태 하나(optionNames)에서 여러 값을 계산해 낸다.
  const unit = calcUnit(menu, optionNames);
  // 옵션을 더한 값으로 배지를 다시 정한다
  const badges = getBadges(unit, rules);

  // 체크박스를 누르면 있으면 빼고, 없으면 넣는다.
  function toggleOption(name: string) {
    setOptionNames((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name],
    );
  }

  return (
    <div>
      <div>
        <img src={menu.image_url} alt={menu.name} width={500} height={500} />
      </div>

      <div>
        <div>
          <p>
            {menu.brand} / {menu.category}
          </p>
          {/* 메뉴 이름 */}
          <h1>{menu.name}</h1>
          <p>{menu.price.toLocaleString("ko-KR")}원</p>
        </div>

        {/* 옵션 체크박스 */}
        <div>
          <h2>옵션</h2>
          {/* 옵션이 없는 메뉴면 안내를 보여 준다 */}
          {menu.options.length === 0 && <p>고를 옵션이 없어요.</p>}
          {/* 옵션마다 체크박스 하나 */}
          {menu.options.map((option) => (
            <label key={option.name}>
              <input
                type="checkbox"
                // 이 옵션이 고른 목록에 있으면 true => 체크됨. 없으면 false => 체크 해제
                checked={optionNames.includes(option.name)}
                onChange={() => toggleOption(option.name)}
              />
              {/* 옵션 이름에 가격이 이미 들어 있다. 예) 샷 추가(+500원) */}
              {option.name}
            </label>
          ))}
        </div>

        {/* 고른 결과: 배지 + 영양표 */}
        <div>
          <div>
            <h2>내가 고른 한 잔(한 개)</h2>
            {/* 고른 옵션까지 더한 가격 */}
            <p>{unit.price.toLocaleString("ko-KR")}원</p>
            {/* 고른 값에 맞는 배지 */}
            <Badges badges={badges} />
          </div>
          {/* 기본 값과 고른 값을 비교하는 표 */}
          <NutritionTable base={menu} selected={unit} />
        </div>
      </div>
    </div>
  );
}
