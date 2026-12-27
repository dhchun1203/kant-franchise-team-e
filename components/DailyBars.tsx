// 1일 기준치 대비 막대. 막대 길이는 style의 width(%)로 정한다.
import { DAILY, NUTRIENTS } from "@/lib/nutrition";
import type { Total } from "@/lib/types";

// 부모가 넘겨주는 props의 모양
type DailyBarsProps = {
  amount: Total;
};

export default function DailyBars({ amount }: DailyBarsProps) {
  return (
    <div className="flex flex-col gap-2">
      {/* 영양 칸마다 막대 하나 */}
      {NUTRIENTS.map((nutrient) => {
        // 이 칸의 값. 예) amount["sugar_g"]
        const value = amount[nutrient.key];
        // 1일 기준의 몇 %인지
        const percent = Math.round((value / DAILY[nutrient.key]) * 100);
        // 막대는 100%까지만 그리고, 넘으면 빨간색으로 바꾼다.
        const width = Math.min(percent, 100);
        const over = percent > 100;
        return (
          <div key={nutrient.key}>
            <div className="flex justify-between text-sm">
              <span>{nutrient.label}</span>
              <span className={over ? "text-bacon font-bold" : ""}>
                {value.toLocaleString("ko-KR", { maximumFractionDigits: 1 })} /{" "}
                {DAILY[nutrient.key].toLocaleString("ko-KR", {
                  maximumFractionDigits: 1,
                })}{" "}
                {nutrient.unit} ({percent}%)
              </span>
            </div>
            <div className="h-2.5 rounded-full bg-mist">
              <div
                className={
                  "h-2.5 rounded-full " + (over ? "bg-bacon" : "bg-brand")
                }
                style={{ width: width + "%" }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
