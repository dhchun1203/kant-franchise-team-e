"use client";

import { useEffect, useState } from "react";

export default function TopButton() {
  // TOP 버튼의 표시 여부를 관리하는 상태변수
  // 초기값은 false로 설정하여 버튼을 숨김
  const [showButton, setShowButton] = useState(false);
  const minScrollY = 1000;

  // 브라우저의 스크롤 이벤트와 상태변수를 연결
  // 빈 의존성 배열([])을 사용하여 최초 마운트 시 이벤트 등록
  useEffect(() => {
    // 현재 스크롤 위치를 확인하여 버튼 표시 여부를 변경하는 함수
    function checkScroll() {
      // window.scrollY: 페이지 상단으로부터 세로로 이동한 거리(px)
      // minScrollY 초과 시 true, minScrollY 이하일 경우 false로 상태 변경
      setShowButton(window.scrollY > minScrollY);
    }

    // 최초 렌더링 후 현재 스크롤 위치를 확인하기 위해 즉시 실행
    checkScroll();

    // 브라우저 내장 메서드 addEventListener로 스크롤 이벤트 등록
    // 이후 스크롤 이벤트가 발생할 때마다 checkScroll 함수 실행
    window.addEventListener("scroll", checkScroll);

    // useEffect에서 반환한 함수는 React의 정리 함수(Cleanup Function)가 됨
    // 컴포넌트가 제거될 때 React가 해당 정리 함수를 실행
    return () => {
      // 브라우저 내장 메서드 removeEventListener로 기존 이벤트 등록 해제
      // 이벤트 등록 시 전달했던 것과 동일한 함수를 전달해야 함
      window.removeEventListener("scroll", checkScroll);
    };
  }, []);

  function moveTop() {
    window.scrollTo(0, 0);
  }

  return (
    <div>
      {/* showButton이 true일 때만 TOP 버튼을 화면에 표시 */}
      {showButton && (
        <button
          onClick={moveTop}
          className="fixed bottom-4 right-4 z-50 rounded-full bg-amber-300 p-3 text-black md:bottom-10 md:right-10 font-semibold text-lg"
        >
          ↑ Top
        </button>
      )}
    </div>
  );
}
