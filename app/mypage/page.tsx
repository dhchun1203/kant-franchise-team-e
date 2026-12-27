import { requireLogin } from "@/lib/auth";
import { getMyOrders } from "@/lib/order";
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

  return (
    <div>
      <h1>마이페이지</h1>

      <div>
        {/* 내 정보 */}
        <p>{user.user_name}</p>
        <p>{user.email}</p>
        <p>총 주문 {orders.length}건</p>
        {/* 회원정보 수정, 탈퇴 페이지로 가는 링크 */}
        <p>
          <Link href={`/users/${user.user_id}/edit`}>정보 수정</Link> |{" "}
          <Link href={`/users/${user.user_id}/delete`}>회원 탈퇴</Link>
        </p>
      </div>
      <div>
        {/* 주문 목록 */}
        <h2>주문 내역</h2>
        {/* 주문이 없을 때 안내 */}
        {orders.length === 0 && <p>아직 주문이 없어요</p>}
        <ul>
          {/* 주문마다 상자 하나 */}
          {orders.map((order) => (
            <li key={order.orderId}>
              <div>
                {/* 주문 번호를 누르면 주문 상세로 이동 */}
                <p>
                  <Link href={`/orders/${order.orderId}`}>
                    주문번호 {order.orderId}
                  </Link>
                </p>
                <p>
                  {/* 주문한 시각을 한국 시간으로 보여준다. */}
                  {order.createdAt.toLocaleString("ko-KR", {
                    timeZone: "Asia/Seoul",
                  })}
                </p>
              </div>
              <ul>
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
              <p>
                <b>{order.totalPrice.toLocaleString("ko-KR")}원</b>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
