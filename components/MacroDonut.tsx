// 탄단지(탄수화물, 단백질, 지방) 비율 도넛.
// 차트 라이브러리 없이 CSS의 conic-gradient(원을 각도로 나눠 칠하기)로 그린다.
import { macroRatio } from "@/lib/nutrition";
import type { Total } from "@/lib/types";

// 부모가 넘겨주는 props의 모양
type MacroDonutProps = {
  amount: Total;
};

// 세 가지 색 (globals.css의 lime, brand, leaf와 같은 값)
const COLORS = {
  carbs: "#c6e94b",
  protein: "#1f7a4d",
  fat: "#6db65b",
};

export default function MacroDonut({ amount }: MacroDonutProps) {
  // 세 영양소의 비율(%)
  const ratio = macroRatio(amount);
  // 모두 0이면 옅은 초록 원을 그린다
  const empty = ratio.carbs + ratio.protein + ratio.fat === 0;

  // 0% ~ 탄수화물 끝, 탄수화물 끝 ~ 단백질 끝, 나머지는 지방
  const carbsEnd = ratio.carbs;
  const proteinEnd = ratio.carbs + ratio.protein;
  // "색 시작% 끝%" 모양의 글자를 만든다
  const carbsPart = `${COLORS.carbs} 0% ${carbsEnd}%`;
  const proteinPart = `${COLORS.protein} ${carbsEnd}% ${proteinEnd}%`;
  const fatPart = `${COLORS.fat} ${proteinEnd}% 100%`;
  // 세 조각을 합친 CSS 값
  const gradient = `conic-gradient(${carbsPart}, ${proteinPart}, ${fatPart})`;

  return (
    <div className="flex items-center gap-4">
      {/* 바깥 원을 색칠하고, 안쪽에 흰 원을 올려 도넛 모양을 만든다. */}
      <div
        className="w-28 h-28 rounded-full flex items-center justify-center shrink-0"
        style={{ background: empty ? "#cfe0c8" : gradient }}
      >
        <div className="w-16 h-16 rounded-full bg-white" />
      </div>
      {/* 색마다 이름과 비율 */}
      <ul className="text-sm flex flex-col gap-1">
        <li className="flex items-center gap-2">
          <span
            className="h-3 w-3 rounded-full"
            style={{ background: COLORS.carbs }}
          />
          탄수화물 {ratio.carbs}%
        </li>
        <li className="flex items-center gap-2">
          <span
            className="h-3 w-3 rounded-full"
            style={{ background: COLORS.protein }}
          />
          단백질 {ratio.protein}%
        </li>
        <li className="flex items-center gap-2">
          <span
            className="h-3 w-3 rounded-full"
            style={{ background: COLORS.fat }}
          />
          지방 {ratio.fat}%
        </li>
      </ul>
    </div>
  );
}
