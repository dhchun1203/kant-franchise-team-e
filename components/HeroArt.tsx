// 메인 배너에 들어가는 그림 세 장. 셋 다 같은 크기(720 x 690)로 그린다.

// 그림 자리: 휴대폰은 글 아래 가운데, 태블릿부터 오른쪽 칸
const ART_CLASS = "mx-auto block w-full max-w-sm px-6 pt-6 md:mr-10 md:px-0";

// 1번 배너: 탄단지 호가 얹힌 컵과 버거
export function CupArt() {
  return (
    <svg viewBox="1135 435 720 690" className={ART_CLASS} aria-hidden="true">
      {/* 탄단지 호 */}
      <g fill="none" strokeWidth="92">
        <path
          d="M1269.5 863A262 262 0 0 1 1531.5 601"
          className="stroke-lime"
        />
        <path
          d="M1531.5 601A262 262 0 0 1 1743.5 709"
          className="stroke-white"
        />
        <path
          d="M1759 733A262 262 0 0 1 1793.5 863"
          className="stroke-leaf-light"
        />
      </g>
      {/* 빨대 양옆을 배너 색으로 띄운다 */}
      <rect x="1513" y="545" width="37" height="120" className="fill-brand" />
      <path
        d="M1531.5 880V508L1581 459"
        className="fill-none stroke-white"
        strokeWidth="21"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <g className="fill-deep font-display text-[48px]" textAnchor="middle">
        <text x="1342" y="704">
          탄
        </text>
        <text x="1656" y="655">
          단
        </text>
        <text x="1782" y="809">
          지
        </text>
      </g>
      {/* 뚜껑, 컵, 라임색 띠 */}
      <rect
        x="1223"
        y="876"
        width="617"
        height="46"
        rx="23"
        className="fill-white"
      />
      <path d="M1251 938H1812L1782 1125H1281Z" className="fill-white" />
      <path d="M1259 987H1804L1789 1080H1274Z" className="fill-lime" />
      {/* 버거: 아래 빵, 패티, 양상추, 위 빵, 깨 */}
      <rect
        x="1155"
        y="1101"
        width="192"
        height="40"
        rx="8"
        className="fill-bun"
      />
      <rect
        x="1152"
        y="1064"
        width="198"
        height="34"
        rx="17"
        className="fill-patty"
      />
      <path
        d="M1149 1064V1052Q1172 1038 1196 1054Q1220 1038 1245 1054Q1270 1038 1294 1054Q1326 1038 1353 1052V1064Z"
        className="fill-leaf"
      />
      <path
        d="M1158 1043C1160 1010 1205 996 1251 996S1342 1010 1344 1043Z"
        className="fill-bun"
      />
      <g className="fill-cream">
        <circle cx="1214" cy="1015" r="5" />
        <circle cx="1251" cy="1004" r="5" />
        <circle cx="1288" cy="1016" r="5" />
      </g>
    </svg>
  );
}

// 2번 배너: 재료가 층층이 떠 있는 버거와 옵션
export function BurgerArt() {
  return (
    <svg viewBox="0 0 720 690" className={ART_CLASS} aria-hidden="true">
      {/* 위 빵과 깨 */}
      <path
        d="M70 250C75 125 200 75 330 75S585 125 590 250Q590 262 578 262H82Q70 262 70 250Z"
        className="fill-bun"
      />
      <g className="fill-cream">
        <ellipse cx="215" cy="150" rx="13" ry="9" />
        <ellipse cx="330" cy="120" rx="13" ry="9" />
        <ellipse cx="445" cy="150" rx="13" ry="9" />
        <ellipse cx="275" cy="190" rx="13" ry="9" />
        <ellipse cx="390" cy="190" rx="13" ry="9" />
      </g>
      {/* 양상추 */}
      <path
        d="M50 335V310Q97 278 143 313Q190 278 237 313Q283 278 330 313Q377 278 423 313Q470 278 517 313Q563 278 610 310V335Z"
        className="fill-brand"
      />
      {/* 치즈 */}
      <path
        d="M62 356H598L540 386H410L330 424L250 386H120Z"
        className="fill-cheese"
      />
      {/* 베이컨 */}
      <path
        d="M72 455Q115 430 158 455T244 455T330 455T416 455T502 455T588 455"
        className="fill-none stroke-bacon"
        strokeWidth="24"
        strokeLinecap="round"
      />
      {/* 패티와 아래 빵 */}
      <rect
        x="58"
        y="494"
        width="544"
        height="84"
        rx="42"
        className="fill-patty"
      />
      <path d="M70 600H590V690H70Z" className="fill-bun" />
      {/* 고른 옵션 */}
      <g className="font-display text-[34px]">
        <rect
          x="430"
          y="336"
          width="280"
          height="68"
          rx="34"
          className="fill-white"
        />
        <text x="570" y="382" textAnchor="middle" className="fill-deep">
          치즈 추가 +700원
        </text>
        <rect
          x="10"
          y="421"
          width="316"
          height="68"
          rx="34"
          className="fill-white"
        />
        <text x="168" y="467" textAnchor="middle" className="fill-deep">
          베이컨 추가 +1,000원
        </text>
      </g>
    </svg>
  );
}

// 3번 배너: 배지 스티커가 붙은 컵
export function BadgeArt() {
  return (
    <svg viewBox="0 0 720 690" className={ART_CLASS} aria-hidden="true">
      {/* 빨대, 뚜껑, 컵 */}
      <path
        d="M360 260V95L425 32"
        className="fill-none stroke-brand"
        strokeWidth="26"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="90"
        y="225"
        width="540"
        height="56"
        rx="28"
        className="fill-brand"
      />
      <path d="M118 299H602L548 690H172Z" className="fill-brand" />
      {/* 배지 스티커 */}
      <g className="font-display" textAnchor="middle">
        <g transform="rotate(-10 225 395)">
          <circle cx="225" cy="395" r="98" className="fill-lime" />
          <text x="225" y="415" className="fill-deep text-[58px]">
            저당
          </text>
        </g>
        <g transform="rotate(8 480 400)">
          <circle cx="480" cy="400" r="112" className="fill-white" />
          <text x="480" y="419" className="fill-deep text-[56px]">
            고단백
          </text>
        </g>
        <g transform="rotate(-5 345 570)">
          <circle cx="345" cy="570" r="106" className="fill-bun" />
          <text x="345" y="587" className="fill-deep text-[48px]">
            저칼로리
          </text>
        </g>
      </g>
    </svg>
  );
}
