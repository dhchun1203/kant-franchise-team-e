import { getAllOrders } from "@/lib/sales";
import OrderListTable from "./OrderListTable";

export default async function OrderList() {
  const allOrders = await getAllOrders();
  return (
    <div>
      <h2>주문내역</h2>
      <OrderListTable allOrders={allOrders} />
    </div>
  );
}
