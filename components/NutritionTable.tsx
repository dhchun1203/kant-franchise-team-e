// 영양성분 표: 기본 메뉴 값과 옵션을 고른 값을 나란히 보여 준다.
import { DAILY, NUTRIENTS } from "@/lib/nutrition";
import type { Total } from "@/lib/types";

// 부모가 넘겨주는 props의 모양
type NutritionTableProps = {
  base: Total;
  selected: Total;
};

export default function NutritionTable({
  // base : 옵션을 더하기 전 메뉴 객체(menu) (ex. 카페라떼의 기본 열량, 당류)
  base,
  // selected : 고른 옵션까지 더한 결과 객체. calcUnit(menu, optionName)이 돌려준 값
  selected,
}: NutritionTableProps) {
  return (
    <div className="overflow-hidden rounded-2xl border border-line">
      {/* 칸 여백은 모든 th, td에 한 번에 준다. 넓은 화면에서는 더 넓게 */}
      <table className="w-full text-right text-sm tabular-nums lg:text-base [&_td]:px-2 [&_td]:py-3.5 sm:[&_td]:px-3 lg:[&_td]:px-5 [&_th]:px-2 [&_th]:py-3 sm:[&_th]:px-3 lg:[&_th]:px-5">
        {/* 표 제목 줄 */}
        <thead>
          <tr className="bg-brand text-white">
            <th className="text-left">항목</th>
            <th>기본</th>
            <th>내 선택</th>
            <th>1일 대비</th>
          </tr>
        </thead>
        <tbody>
          {/* 영양 칸마다 한 줄 */}
          {NUTRIENTS.map((nutrient) => {
            // 기본 메뉴 값
            const before = base[nutrient.key];
            // 옵션을 고른 값
            const after = selected[nutrient.key];
            // 1일 기준의 몇 %인지
            const percent = Math.round((after / DAILY[nutrient.key]) * 100);
            return (
              <tr key={nutrient.key} className="border-t border-line">
                <td className="text-left">{nutrient.label}</td>
                <td>
                  {before.toLocaleString("ko-KR", { maximumFractionDigits: 1 })}{" "}
                  {nutrient.unit}
                </td>
                {/* 값이 바뀐 칸만 라임색으로 칠한다 */}
                <td className={before !== after ? "bg-lime font-semibold" : ""}>
                  {after.toLocaleString("ko-KR", { maximumFractionDigits: 1 })}{" "}
                  {nutrient.unit}
                </td>
                <td>{percent}%</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
