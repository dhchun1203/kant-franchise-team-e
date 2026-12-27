// 브라우저에서 움직이는 컴포넌트라는 표시
"use client";

import MenuCard from "./MenuCard";
import type { BadgeRules, Menu } from "../lib/types";
// 값이 바뀌면 화면을 다시 그려 주는 Hook
import { useState } from "react";
import { getBadges } from "../lib/nutrition";

// 부모가 넘겨주는 props의 모양
type MenuListProps = {
  menus: Menu[];
  rules: BadgeRules;
};

// menus, rules를 props로 전달받으므로 별도의 DB 조회 및 async 선언 불필요
export default function MenuList({ menus, rules }: MenuListProps) {
  // 브랜드명 추출 및 중복 제거(Set 활용) 후 "전체"를 포함한 버튼 목록 생성
  // Set은 map()을 지원하지 않으므로 스프레드 연산자로 배열 변환
  const brandList = ["전체", ...new Set(menus.map((menu) => menu.brand))];

  // react hook은 컴포넌트 함수 내부 최상위 호출 필요

  // 브랜드 선택 상태 (+ 나중에 버튼으로 선택)
  const [brand, setBrand] = useState("전체");

  // 검색어 입력 상태 (+ 나중에 input으로 입력받기)
  const [keyword, setKeyword] = useState("");

  // 뱃지 선택 상태 (+ 나중에 드롭다운에서 선택)
  const [badges, setBadges] = useState("전체");

  // 브랜드, 키워드, 배지 조건을 모두 충족하는 필터링된 메뉴 목록 생성
  const visibleMenus = menus.filter((menu) => {
    // 브랜드 조건: 전체 선택 또는 선택한 브랜드와 일치하면 남김
    const matchBrand = brand === "전체" || menu.brand === brand;

    // 키워드 조건: 앞뒤 공백 및 대소문자 차이를 무시하고 포함 여부 검사
    // 빈 문자열은 모든 문자열에 포함되므로 검색어 미입력 시 자동 통과
    const matchKeyword = menu.name
      .toUpperCase()
      .includes(keyword.trim().toUpperCase());

    // 현재 메뉴가 충족하는 배지 목록 생성
    const menuBadges = getBadges(menu, rules);

    // 배지 조건: 전체 선택 또는 메뉴의 배지 목록에 선택한 배지가 포함
    const matchBadges = badges === "전체" || menuBadges.includes(badges);

    // 세 가지 조건을 모두 충족하는 메뉴만 반환 배열에 포함
    return matchBrand && matchKeyword && matchBadges;
  });
  return (
    <div>
      {/* 필터 상자: 브랜드 버튼 줄과 검색 줄 */}
      <div className="mb-6 flex flex-col gap-3 rounded-2xl bg-mist p-3 md:p-4">
        {/* 브랜드 버튼. grow로 남는 너비를 나눠 가져 한 줄을 꽉 채운다 */}
        <div className="flex flex-wrap gap-2">
          {brandList.map((brandName) => (
            <button
              key={brandName}
              onClick={() => setBrand(brandName)}
              // 고른 브랜드는 초록으로 채운다
              className={`min-h-12 grow rounded-xl border px-3 font-semibold md:basis-0 ${
                brand === brandName
                  ? "border-brand bg-brand text-white"
                  : "border-line bg-white text-brand hover:border-brand"
              }`}
            >
              {brandName}
            </button>
          ))}
        </div>

        {/* 검색어가 남는 너비를 채운다. 휴대폰에서는 검색어만 한 줄을 다 쓴다 */}
        <div className="grid grid-cols-2 gap-2 md:grid-cols-[1fr_auto_auto]">
          {/* 키워드 입력창 */}
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="메뉴 이름 검색"
            aria-label="메뉴 이름 검색"
            className="input col-span-2 md:col-span-1"
          />

          {/* 뱃지 선택 드롭다운 */}
          <div className="relative">
            <select
              value={badges}
              onChange={(e) => setBadges(e.target.value)}
              aria-label="배지 고르기"
              className="input appearance-none pr-10"
            >
              {/* value가 badges 상태에 들어간다 */}
              <option value="전체">모든 배지</option>
              <option value="저당">저당</option>
              <option value="고단백">고단백</option>
              <option value="저칼로리">저칼로리</option>
            </select>
            {/* 기본 화살표 대신 그린 화살표. 눌러도 select가 열리게 클릭을 통과시킨다 */}
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute top-1/2 right-3 h-5 w-5 -translate-y-1/2 fill-none stroke-brand stroke-2"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </div>

          {/* 검색 필터 초기화 버튼 */}
          <button
            className="min-h-12 rounded-xl border border-line bg-white px-5 font-semibold text-brand hover:border-brand"
            onClick={() => {
              setBadges("전체");
              setBrand("전체");
              setKeyword("");
            }}
          >
            필터 초기화
          </button>
        </div>
      </div>

      {/* 총 메뉴 개수 */}
      <p className="mb-4 font-semibold">총 {visibleMenus.length}개 메뉴</p>

      {/* 필터 결과 아무것도 없으면 출력되는 안내문 */}
      {visibleMenus.length === 0 && "해당하는 메뉴가 없습니다."}

      {/* 메뉴카드 출력 */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-4">
        {visibleMenus.map((menu) => (
          <MenuCard key={menu.id} menu={menu} rules={rules} />
        ))}
      </div>
    </div>
  );
}
