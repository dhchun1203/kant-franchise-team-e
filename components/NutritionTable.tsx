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
    <table>
      {/* 표 제목 줄 */}
      <thead>
        <tr>
          <th>항목</th>
          <th>기본</th>
          <th>내 선택</th>
          <th>1일 기준 대비</th>
        </tr>
      </thead>
      <tbody>
        {/* 영양 칸마다 한 줄 */}
        {NUTRIENTS.map((nutrient) => {
          // 기본 메뉴 값
          const before = base[nutrient.key];
          // 옵션을 고른 값
          const after = selected[nutrient.key];
          // 1일 기준의 몇 % 인지
          const percent = Math.round((after / DAILY[nutrient.key]) * 100);
          return (
            <tr key={nutrient.key}>
              <td>{nutrient.label}</td>
              <td>
                {before.toLocaleString("ko-KR", { maximumFractionDigits: 1 })}{" "}
                {nutrient.unit}
              </td>
              {/* 값이 바뀐 칸만 굵게. 나중에 css 로 수정 */}
              <td>
                {before !== after ? (
                  <b>
                    {after.toLocaleString("ko-KR", {
                      maximumFractionDigits: 1,
                    })}
                  </b>
                ) : (
                  after.toLocaleString("ko-KR", { maximumFractionDigits: 1 })
                )}{" "}
                {nutrient.unit}
              </td>
              <td>{percent}%</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}
