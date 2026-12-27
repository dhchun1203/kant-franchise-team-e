// 탄단지 컵: 열량에서 탄수화물, 단백질, 지방이 차지하는 비율을 호의 길이로 보여 준다.
import type { Total } from "@/lib/types";

// 부모가 넘겨주는 props의 모양
type MacroCupProps = {
  total: Total;
};

// 호 사이를 띄우는 간격. 호 전체 길이를 100으로 본다
const GAP = 3;

export default function MacroCup({ total }: MacroCupProps) {
  // 1g의 열량: 탄수화물 4kcal, 단백질 4kcal, 지방 9kcal
  const carbs = total.carbs_g * 4;
  const protein = total.protein_g * 4;
  const fat = total.fat_g * 9;
  const sum = carbs + protein + fat;

  // 셋 다 0인 메뉴는 0으로 나누지 않게 0%로 둔다
  const toPercent = (value: number) => (sum === 0 ? 0 : (value / sum) * 100);

  // start: 호가 시작하는 위치, percent: 호의 길이
  const parts = [
    {
      label: "탄수화물",
      percent: toPercent(carbs),
      start: 0,
      stroke: "stroke-lime",
      dot: "bg-lime",
    },
    {
      label: "단백질",
      percent: toPercent(protein),
      start: toPercent(carbs),
      stroke: "stroke-brand",
      dot: "bg-brand",
    },
    {
      label: "지방",
      percent: toPercent(fat),
      start: toPercent(carbs + protein),
      stroke: "stroke-leaf",
      dot: "bg-leaf",
    },
  ];

  return (
    <div className="flex flex-col items-center gap-4">
      <svg viewBox="1215 440 633 805" className="w-52" aria-hidden="true">
        {/* 빨대. 호를 나누는 선처럼 보이지 않게 호 뒤에 옅게 그린다 */}
        <path
          d="M1531.5 880V508L1581 459"
          className="fill-none stroke-line"
          strokeWidth="24"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* 비율이 없을 때도 모양이 보이게 옅은 호를 깔아 둔다 */}
        {sum === 0 && (
          <path
            d="M1269.5 863A262 262 0 0 1 1793.5 863"
            className="fill-none stroke-line"
            strokeWidth="92"
          />
        )}
        {/* pathLength를 100으로 두면 퍼센트를 그대로 길이로 쓸 수 있다 */}
        {parts.map((part) => (
          <path
            key={part.label}
            d="M1269.5 863A262 262 0 0 1 1793.5 863"
            pathLength={100}
            strokeWidth="92"
            strokeDasharray={`${Math.max(part.percent - GAP, 0).toFixed(2)} 200`}
            strokeDashoffset={(-part.start - GAP / 2).toFixed(2)}
            className={`fill-none transition-all duration-500 motion-reduce:transition-none ${part.stroke}`}
          />
        ))}
        {/* 뚜껑, 컵, 라임색 띠 */}
        <rect
          x="1223"
          y="876"
          width="617"
          height="46"
          rx="23"
          className="fill-brand"
        />
        <path
          d="M1251 938H1812L1765 1222Q1762 1240 1744 1240H1319Q1301 1240 1298 1222Z"
          className="fill-brand"
        />
        <path
          d="M1261.300 1000H1801.700L1778.600 1140H1284.400Z"
          className="fill-lime"
        />
        {/* 띠에 열량을 적는다 */}
        <text
          x="1531.5"
          y="1104"
          textAnchor="middle"
          className="fill-deep font-display text-[92px]"
        >
          {Math.round(total.calories).toLocaleString("ko-KR")} kcal
        </text>
      </svg>

      {/* 색만으로 구분하지 않게 이름과 숫자를 같이 적는다 */}
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1">
        {parts.map((part) => (
          <li key={part.label} className="flex items-center gap-1.5">
            <span className={`h-3 w-3 rounded-full ${part.dot}`} />
            {part.label} <b>{Math.round(part.percent)}%</b>
          </li>
        ))}
      </ul>
    </div>
  );
}
