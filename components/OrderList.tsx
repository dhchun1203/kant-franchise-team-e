// 전체 주문을 DB에서 읽어 표에 넘겨준다
import { getAllOrders } from "@/lib/sales";
import OrderListTable from "./OrderListTable";

export default async function OrderList() {
  const allOrders = await getAllOrders();
  return (
    <section className="box">
      <h2 className="mb-4 text-2xl">주문내역</h2>
      <OrderListTable allOrders={allOrders} />
    </section>
  );
}
