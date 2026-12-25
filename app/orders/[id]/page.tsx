import { requireLogin } from "@/lib/auth";
import { getOrderById } from "@/lib/order";
import OrderDetail from "@/components/OrderDetail";
import { notFound } from "next/navigation";

export default async function OrderPage({
  params,
  searchParams,
}: PageProps<"/orders/[id]">) {
  // 로그인 확인
  const userId = await requireLogin();

  // 주문번호 가져오기
  const { id } = await params;

  // 결제 완료 여부 가져오기
  const { completed } = await searchParams;

  // DB에서 주문 상세 내역 조회
  const orderRows = await getOrderById(id, userId);

  // 조회된 주문이 없는 경우
  if (orderRows.length === 0) {
    notFound();
  }

  // 조회된 데이터를 컴포넌트에 전달
  return (
    <OrderDetail
      id={id}
      orderRows={orderRows}
      completed={completed === "true"}
    />
  );
}
