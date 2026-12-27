// 브라우저에서 움직이는 컴포넌트라는 표시
"use client";

// 메인 화면 맨 위의 배너. 세 장이 4초마다 옆으로 넘어간다.
import { useEffect, useState } from "react";
import { BadgeArt, BurgerArt, CupArt } from "@/components/HeroArt";

// 다음 장으로 넘어가는 간격(밀리초). 4000 = 4초
const INTERVAL = 4000;

// 배너 세 장의 내용과 색
const SLIDES = [
  {
    first: "고르는 순간,",
    second: "영양성분까지 한눈에",
    text: "옵션을 고르면 가격, 영양성분, 배지가 바로 바뀌어요.",
    box: "bg-brand text-white",
    accent: "text-lime",
    Art: CupArt,
  },
  {
    first: "더하고 빼고,",
    second: "내 입맛대로 한 끼",
    text: "치즈는 더하고 피클은 빼고, 원하는 대로 골라요.",
    box: "bg-lime text-deep",
    accent: "text-brand",
    Art: BurgerArt,
  },
  {
    first: "저당, 고단백,",
    second: "배지로 바로 찾기",
    text: "나에게 맞는 배지를 골라 메뉴를 좁혀 보세요.",
    box: "bg-leaf-light text-deep",
    accent: "text-deep",
    Art: BadgeArt,
  },
];

// 마지막 장 뒤에 첫 장을 한 번 더 붙인다. 3번에서 1번으로 갈 때도 같은 방향으로 넘어간다.
const TRACK = [...SLIDES, SLIDES[0]];

export default function Hero() {
  // 지금 보이는 장의 번호. 3이면 뒤에 붙인 첫 장이다
  const [index, setIndex] = useState(0);
  // 미끄러지는 움직임을 켤지
  const [moving, setMoving] = useState(true);
  // 자동으로 넘기는 중인지
  const [playing, setPlaying] = useState(true);

  // 자동으로 넘기는 동안 4초마다 다음 장으로 간다
  useEffect(() => {
    if (!playing) {
      return;
    }
    const timer = setInterval(() => {
      // 기기에서 "동작 줄이기"를 켰으면 자동으로 넘기지 않는다
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setPlaying(false);
        return;
      }
      setMoving(true);
      setIndex((prev) => Math.min(prev + 1, SLIDES.length));
    }, INTERVAL);
    // 멈추거나 화면을 떠나면 타이머를 지운다
    return () => clearInterval(timer);
  }, [playing]);

  // 뒤에 붙인 첫 장까지 다 넘어갔으면, 움직임 없이 진짜 첫 장으로 바꾼다
  function handleMoved() {
    if (index === SLIDES.length) {
      setMoving(false);
      setIndex(0);
    }
  }

  // 점을 누르면 그 장으로 가고, 천천히 볼 수 있게 자동 넘김을 멈춘다
  function goTo(slideIndex: number) {
    setPlaying(false);
    setMoving(true);
    setIndex(slideIndex);
  }

  return (
    <section aria-label="알고잇 소개" className="mb-6">
      <div className="overflow-hidden rounded-3xl">
        {/* 네 장을 옆으로 늘어놓고, 통째로 왼쪽으로 민다 */}
        <div
          className={`flex ${moving ? "transition-transform duration-500 ease-in-out" : ""}`}
          style={{ transform: `translateX(-${index * 100}%)` }}
          onTransitionEnd={handleMoved}
        >
          {TRACK.map((slide, slideIndex) => (
            <div
              key={slideIndex}
              // 안 보이는 장은 화면 낭독기가 건너뛰게 한다
              aria-hidden={slideIndex !== index}
              className={`grid w-full shrink-0 grid-rows-[1fr_auto] items-end md:grid-cols-2 md:grid-rows-1 ${slide.box}`}
            >
              <div className="self-start px-6 pt-8 md:self-center md:px-10 md:py-10">
                <h2 className="text-4xl leading-tight text-inherit lg:text-5xl lg:leading-tight">
                  {slide.first}
                  <span className={`block ${slide.accent}`}>
                    {slide.second}
                  </span>
                </h2>
                <p className="mt-4 text-lg text-balance">{slide.text}</p>
              </div>
              <slide.Art />
            </div>
          ))}
        </div>
      </div>

      {/* 장 고르기와 멈춤 버튼 */}
      <div className="mt-1 flex items-center justify-center">
        {SLIDES.map((slide, slideIndex) => {
          const active = index % SLIDES.length === slideIndex;
          return (
            <button
              key={slide.first}
              onClick={() => goTo(slideIndex)}
              aria-label={`배너 ${slideIndex + 1} 보기`}
              aria-current={active}
              className="grid h-11 w-9 place-items-center"
            >
              <span
                className={`h-2.5 rounded-full transition-all ${active ? "w-7 bg-brand" : "w-2.5 bg-leaf-light"}`}
              />
            </button>
          );
        })}
        <button
          onClick={() => setPlaying(!playing)}
          aria-label={playing ? "배너 자동 넘김 멈추기" : "배너 자동 넘김 시작"}
          className="grid h-11 w-11 place-items-center"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 fill-brand"
            aria-hidden="true"
          >
            {playing ? (
              <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
            ) : (
              <path d="M7 4.500v15l12-7.500z" />
            )}
          </svg>
        </button>
      </div>
    </section>
  );
}
