// 브라우저에서 움직이는 컴포넌트라는 표시
"use client";

// 메뉴 상세: 옵션을 고를 때마다 가격, 영양, 배지를 다시 계산한다.
import { useState } from "react";
import Badges from "@/components/Badges";
import MacroCup from "@/components/MacroCup";
import NutritionTable from "@/components/NutritionTable";
import { calcUnit, getBadges, multiplyTotal } from "@/lib/nutrition";
import type { BadgeRules, Menu } from "@/lib/types";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

// 부모가 넘겨주는 props의 모양
type MenuDetailProps = {
  menu: Menu;
  rules: BadgeRules;
};

export default function MenuDetail({ menu, rules }: MenuDetailProps) {
  // 장바구니에 담는 함수를 꺼낸다
  const { addToCart } = useCart();

  // 이 화면에서만 쓰는 상태: 고른 옵션 이름들, 수량, 담은 뒤 안내 문구
  const [optionNames, setOptionNames] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  // 상태 하나(optionNames)에서 여러 값을 계산해 낸다. (파생값)
  const unit = calcUnit(menu, optionNames);

  // 한 개 값 X 수량
  const total = multiplyTotal(unit, quantity);
  // 옵션을 더한 값으로 배지를 다시 정한다
  const badges = getBadges(unit, rules);

  // 체크박스를 누르면 있으면 빼고, 없으면 넣는다.
  function toggleOption(name: string) {
    // 옵션을 바꾸면 이전 안내 문구를 지운다
    setMessage("");
    setOptionNames((prev) =>
      prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name],
    );
  }

  // 담기 버튼을 누르면 담고, 고른 값을 처음으로 되돌린다.
  function handleAdd() {
    addToCart(menu.id, optionNames, quantity);
    setMessage("장바구니에 담았어요.");
    setOptionNames([]);
    setQuantity(1);
  }

  return (
    // 태블릿부터 사진과 내용을 두 칸으로 나눈다
    <div className="grid gap-8 md:grid-cols-2 md:gap-10">
      <div>
        <img
          src={menu.image_url}
          alt={menu.name}
          width={500}
          height={500}
          className="aspect-square w-full rounded-3xl border border-line bg-white object-contain p-6 md:sticky md:top-6"
        />
      </div>

      <div className="flex flex-col gap-8">
        <div>
          <p className="text-sm">
            {menu.brand} / {menu.category}
          </p>
          {/* 메뉴 이름 */}
          <h1 className="mt-1 text-4xl">{menu.name}</h1>
          {/* 품절일 때만 보인다 */}
          {menu.sold_out && (
            <p className="mt-2 font-semibold text-bacon">품절된 메뉴입니다.</p>
          )}
          <p className="mt-2 text-lg">{menu.price.toLocaleString("ko-KR")}원</p>
        </div>

        {/* 옵션 체크박스 */}
        <div>
          <h2 className="mb-3 text-2xl">옵션</h2>
          {/* 옵션이 없는 메뉴면 안내를 보여 준다 */}
          {menu.options.length === 0 && <p>고를 옵션이 없어요.</p>}
          {/* 옵션마다 체크박스 하나 */}
          {menu.options.map((option) => (
            <label
              key={option.name}
              // 체크한 옵션은 옅은 초록으로 칠한다
              className="mb-2 flex min-h-12 items-center gap-3 rounded-xl border border-line px-4 hover:bg-mist has-checked:border-brand has-checked:bg-mist has-checked:font-semibold"
            >
              <input
                type="checkbox"
                className="h-5 w-5 accent-brand"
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
          <div className="mb-6 flex flex-col items-center gap-2 text-center">
            <h2 className="text-2xl">내가 고른 한 잔(한 개)</h2>
            {/* 고른 옵션까지 더한 가격 */}
            <p className="text-lg font-semibold">
              {unit.price.toLocaleString("ko-KR")}원
            </p>
            {/* 고른 값에 맞는 배지 */}
            <Badges badges={badges} />
          </div>
          {/* 고른 옵션에 따라 움직이는 탄단지 컵 */}
          <div className="mb-6">
            <MacroCup total={unit} />
          </div>
          {/* 기본 값과 고른 값을 비교하는 표 */}
          <NutritionTable base={menu} selected={unit} />
        </div>
        {/* 담은 뒤에만 안내 박스와 장바구니 링크를 보여 준다 */}
        {message && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 rounded-xl border border-brand bg-mist p-4 text-lg font-semibold"
          >
            <p>{message}</p>
            <Link href="/cart" className="text-brand underline">
              장바구니 보기
            </Link>
          </div>
        )}
        {/* 수량과 담기 */}
        <div className="flex items-center gap-3">
          {/* 수량이 1이면 더 줄일 수 없다 */}
          <button
            className="btn"
            aria-label="수량 줄이기"
            onClick={() => setQuantity(quantity - 1)}
            disabled={quantity <= 1}
          >
            -
          </button>
          <span className="min-w-6 text-center text-lg font-semibold">
            {quantity}
          </span>
          <button
            className="btn"
            aria-label="수량 늘리기"
            onClick={() => setQuantity(quantity + 1)}
          >
            +
          </button>
          {/* 버튼에 총 가격을 같이 보여 준다 */}
          {/* 품절이면 버튼을 막아 담을 수 없게 한다 */}
          <button
            onClick={handleAdd}
            disabled={menu.sold_out}
            className="btn-main flex-1"
          >
            {total.price.toLocaleString("ko-KR")}원 담기
          </button>
        </div>
      </div>
    </div>
  );
}
