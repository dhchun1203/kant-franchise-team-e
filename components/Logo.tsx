// 알고잇 로고: 탄단지 호가 얹힌 빨대 컵
export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      {/* 옆에 글자가 있어서 그림은 화면 낭독기가 건너뛰게 한다 */}
      <svg
        viewBox="1215 440 633 805"
        className="h-12 w-auto"
        aria-hidden="true"
      >
        {/* 탄단지 호 */}
        <g fill="none" strokeWidth="92">
          <path
            d="M1269.5 863A262 262 0 0 1 1500 603"
            className="stroke-lime"
          />
          <path
            d="M1563 603A262 262 0 0 1 1743.5 709"
            className="stroke-brand"
          />
          <path
            d="M1762 740A262 262 0 0 1 1793.5 863"
            className="stroke-leaf"
          />
        </g>
        {/* 빨대 */}
        <path
          d="M1531.5 880V508L1581 459"
          className="fill-none stroke-brand"
          strokeWidth="26"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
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
      </svg>
      <span className="font-display text-3xl leading-none text-brand">
        알고잇
      </span>
    </span>
  );
}
