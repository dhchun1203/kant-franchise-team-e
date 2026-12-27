// 브라우저에서 움직이는 컴포넌트라는 표시
"use client";

// 장바구니: 줄마다 수량을 바꾸고, 전체 합계와 1일 기준 대비를 보여 준다.
import Link from "next/link";
import DailyBars from "@/components/DailyBars";
import MacroDonut from "@/components/MacroDonut";
import { useCart } from "@/context/CartContext";
import { calcCartTotal, calcUnit } from "@/lib/nutrition";
import type { Menu } from "@/lib/types";

// 부모가 넘겨주는 props의 모양
type CartViewProps = {
  menus: Menu[];
};

export default function CartView({ menus }: CartViewProps) {
  // Context에서 필요한 값과 함수만 꺼낸다
  const { ready, cart, changeQuantity, removeFromCart } = useCart();

  // 브라우저 저장값을 다 꺼내기 전에는 잠깐 기다린다. (빈 장바구니가 깜빡이지 않게)
  if (!ready) {
    return <p>불러오는 중...</p>;
  }

  // 비었으면 안내만 보여 준다
  if (cart.length === 0) {
    return <p>장바구니가 비었어요.</p>;
  }

  // 장바구니 전체 합계
  const total = calcCartTotal(cart, menus);

  return (
    <div className="grid lg:grid-cols-3 gap-6">
      {/* 왼쪽: 담은 줄 목록 */}
      <ul className="lg:col-span-2 flex flex-col gap-3">
        {/* 담은 줄마다 하나씩 그린다 */}
        {cart.map((item) => {
          // 담은 id로 메뉴 정보를 찾는다
          const menu = menus.find((m) => m.id === item.menuId);
          // DB에서 메뉴가 사라졌으면 그 줄은 건너뛴다.
          if (!menu) {
            return null;
          }
          // 옵션까지 더한 한 개 값
          const unit = calcUnit(menu, item.optionNames);
          return (
            <li
              key={item.key}
              className="box flex flex-col sm:flex-row sm:items-center gap-3"
            >
              <div className="flex-1">
                <p className="text-sm">{menu.brand}</p>
                <p className="font-semibold">{menu.name}</p>
                <p className="text-sm">
                  {/* 옵션이 있으면 쉼표로 잇고, 없으면 "옵션 없음" */}
                  {item.optionNames.length > 0
                    ? item.optionNames.join(", ")
                    : "옵션 없음"}
                </p>
                <p className="text-sm">
                  한 개 {unit.price.toLocaleString("ko-KR")}원 /{" "}
                  {Math.round(unit.calories)} kcal
                </p>
              </div>
              <div className="flex items-center gap-2">
                {/* 수량 1 줄이기. 0이 되면 줄이 지워진다 */}
                <button
                  className="btn"
                  aria-label="수량 줄이기"
                  onClick={() => changeQuantity(item.key, item.quantity - 1)}
                >
                  -
                </button>
                <span className="w-8 text-center">{item.quantity}</span>
                {/* 수량 1 늘리기 */}
                <button
                  className="btn"
                  aria-label="수량 늘리기"
                  onClick={() => changeQuantity(item.key, item.quantity + 1)}
                >
                  +
                </button>
              </div>
              {/* 한 개 가격 x 수량 */}
              <p className="w-24 font-display text-lg text-brand sm:text-right">
                {(unit.price * item.quantity).toLocaleString("ko-KR")}원
              </p>
              {/* 이 줄을 지운다 */}
              <button className="btn" onClick={() => removeFromCart(item.key)}>
                삭제
              </button>
            </li>
          );
        })}
      </ul>

      {/* 오른쪽: 합계와 차트 */}
      <div className="flex flex-col gap-4">
        <div className="box">
          <p className="text-sm">총 결제 금액</p>
          <p className="mb-4 font-display text-3xl text-brand">
            {total.price.toLocaleString("ko-KR")}원
          </p>
          {/* 주문서로 이동. 로그인하지 않았으면 로그인 화면으로 간다 */}
          <Link href="/orders/new" className="btn-main w-full">
            주문하기
          </Link>
        </div>
        <div className="box">
          <h2 className="mb-4 text-xl">탄단지 비율</h2>
          {/* 탄수화물, 단백질, 지방 비율 도넛 */}
          <MacroDonut amount={total} />
        </div>
        <div className="box">
          <h2 className="mb-4 text-xl">1일 기준 대비</h2>
          {/* 1일 기준 대비 막대 */}
          <DailyBars amount={total} />
        </div>
      </div>
    </div>
  );
}
