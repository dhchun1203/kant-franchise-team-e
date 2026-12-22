"use client";

import MenuCard from "./MenuCard";
import type { BadgeRules, Menu } from "../lib/types";
import { useState } from "react";
import { getBadges } from "../lib/nutrition";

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
      {/* 브랜드 버튼 */}
      {brandList.map((brandName) => (
        <button key={brandName} onClick={() => setBrand(brandName)}>
          {brandName}
        </button>
      ))}

      {/* 키워드 입력창 */}
      <input value={keyword} onChange={(e) => setKeyword(e.target.value)} />

      {/* 뱃지 선택 드롭다운 */}
      <select value={badges} onChange={(e) => setBadges(e.target.value)}>
        <option value="전체">전체</option>
        <option value="저당">저당</option>
        <option value="고단백">고단백</option>
        <option value="저칼로리">저칼로리</option>
      </select>

      {/* 검색 필터 초기화 버튼 */}
      <button
        onClick={() => {
          setBadges("전체");
          setBrand("전체");
          setKeyword("");
        }}
      >
        필터 초기화
      </button>

      {/* 총 메뉴 개수 */}
      <p>총 {visibleMenus.length}개 메뉴</p>

      {/* 필터 결과 아무것도 없으면 출력되는 안내문 */}
      {visibleMenus.length === 0 && "해당하는 메뉴가 없습니다."}

      {/* 메뉴카드 출력 */}
      {visibleMenus.map((menu) => (
        <MenuCard key={menu.id} menu={menu} rules={rules} />
      ))}
    </div>
  );
}
