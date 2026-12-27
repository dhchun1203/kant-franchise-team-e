// 마이페이지(/mypage): 내 정보, 오늘 주문한 양(1일 기준 대비), 주문 내역
import DailyBars from "@/components/DailyBars";
import MacroDonut from "@/components/MacroDonut";
import { requireLogin } from "@/lib/auth";
import { getMyOrders, getTodayTotal } from "@/lib/order";
import { getUserById } from "@/lib/users";
import Link from "next/link";

export default async function MyPage() {
  // 로그인 전이면 로그인 화면으로 보내고, 로그인 했으면 회원 번호를 받는다.
  const userId = await requireLogin();
  // 번호로 회원 정보를 읽는다.
  const user = await getUserById(userId);
  // 회원 정보가 없으면 안내만 보여 준다.
  if (!user) return <p>회원정보를 찾을 수 없습니다.</p>;

  // 내 주문 목록
  const orders = await getMyOrders(user.user_id);
  // 오늘 주문한 양의 합계
  const todayTotal = await getTodayTotal(user.user_id);

  return (
    <div className="flex flex-col gap-6">
      <h1 className="page-title mb-0">마이페이지</h1>

      <div className="box">
        {/* 내 정보 */}
        <p className="font-semibold">{user.user_name}님</p>
        <p className="text-sm">{user.email}</p>
        <p className="text-sm">총 주문 {orders.length}건</p>
        {/* 회원정보 수정, 탈퇴 페이지로 가는 링크 */}
        <p className="text-sm mt-2">
          <Link
            href={`/users/${user.user_id}/edit`}
            className="text-brand underline"
          >
            정보 수정
          </Link>{" "}
          |{" "}
          <Link
            href={`/users/${user.user_id}/delete`}
            className="text-brand underline"
          >
            회원 탈퇴
          </Link>
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="box">
          {/* 1일 기준 대비 막대 */}
          <h2 className="mb-4 text-xl">오늘 주문한 양 / 1일 기준</h2>
          <DailyBars amount={todayTotal} />
        </div>
        <div className="box">
          {/* 탄수화물, 단백질, 지방 비율 도넛 */}
          <h2 className="mb-4 text-xl">오늘 탄단지 비율</h2>
          <MacroDonut amount={todayTotal} />
        </div>
      </div>

      <div>
        {/* 주문 목록 */}
        <h2 className="mb-4 text-2xl">주문 내역</h2>
        {/* 주문이 없을 때 안내 */}
        {orders.length === 0 && <p>아직 주문이 없어요.</p>}
        <ul className="flex flex-col gap-3">
          {/* 주문마다 상자 하나 */}
          {orders.map((order) => (
            <li key={order.orderId} className="box">
              <div className="flex flex-wrap justify-between gap-2 mb-2">
                {/* 주문 번호를 누르면 주문 상세로 이동 */}
                <p className="font-semibold">
                  <Link
                    href={`/orders/${order.orderId}`}
                    className="text-brand underline"
                  >
                    주문번호 {order.orderId}
                  </Link>
                </p>
                <p className="text-sm">
                  {/* 주문한 시각을 한국 시간으로 보여준다. */}
                  {order.createdAt.toLocaleString("ko-KR", {
                    timeZone: "Asia/Seoul",
                  })}
                </p>
              </div>
              <ul className="text-sm mb-2">
                {/* 주문에 담긴 메뉴 줄 */}
                {order.lines.map((line, index) => (
                  // 같은 메뉴가 옵션만 달리 두 줄 있을 수 있어서 순서 번호를 key로 사용한다.
                  <li key={index}>
                    {line.menuName}
                    {line.optionNames.length > 0 &&
                      " (" + line.optionNames.join(", ") + ")"}{" "}
                    x {line.quantity}
                  </li>
                ))}
              </ul>
              <p className="text-sm">
                <b>{order.totalPrice.toLocaleString("ko-KR")}원</b>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
