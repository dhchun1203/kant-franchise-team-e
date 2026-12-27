"use client";
// 주문 내역 표. 회원번호로 거르고 10건씩 나눠 보여 준다

import { OrderSummary } from "@/lib/types";
import { useState } from "react";

// 부모가 넘겨주는 props의 모양
type OrderListTableProps = {
  allOrders: OrderSummary[];
};

export default function OrderListTable({ allOrders }: OrderListTableProps) {
  // 검색할 회원 번호를 저장하는 상태변수 selectedUserId
  const [selectedUserId, setSelectedUserId] = useState(0);
  const selectedOrders =
    selectedUserId === 0
      ? allOrders
      : allOrders.filter((order) => order.user_id === selectedUserId);
  // 페이지네이션 : 현재 페이지 번호를 저장하는 상태 변수 선언
  const [currentPage, setCurrentPage] = useState(1);
  // 한 페이지에 표시할 주문 수 지정(10건)
  const pageSize = 10;
  // 전체 페이지 수 계산(전체 주문 건수 / 한 페이지당 주문 건수를 올림하여 계산)
  const totalPages = Math.ceil(selectedOrders.length / pageSize);
  // 시작 인덱스, 종료 인덱스
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = currentPage * pageSize;
  // 현재 페이지에 표시할 주문 추출(slice 활용)
  const paginatedOrders = selectedOrders.slice(startIndex, endIndex);
  return (
    <div>
      <div className="flex gap-2 mb-3 max-w-md">
        <input
          className="input"
          placeholder="회원번호 검색"
          aria-label="회원번호 검색"
          value={selectedUserId === 0 ? "" : selectedUserId}
          onChange={(e) => {
            setSelectedUserId(Number(e.target.value));
            setCurrentPage(1);
          }}
          type="number"
        ></input>
        <button
          className="btn shrink-0"
          onClick={() => {
            setSelectedUserId(0);
            setCurrentPage(1);
          }}
        >
          전체보기
        </button>
      </div>
      {/* 표가 화면보다 넓으면 옆으로 밀어 볼 수 있게 */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm whitespace-nowrap">
          <thead>
            <tr className="border-b border-line text-left">
              <th className="py-3 pr-4">주문번호</th>
              <th className="py-3 pr-4">회원번호</th>
              <th className="py-3 pr-4">주문일시</th>
              <th className="py-3 pr-4">주문내역</th>
              <th className="py-3 pr-4">주문금액</th>
            </tr>
          </thead>
          <tbody>
            {/* 주문 하나가 표의 한 줄이 된다 */}
            {paginatedOrders.map((order) => (
              <tr key={order.order_id} className="border-b border-line">
                <td className="py-3 pr-4">{order.order_id}</td>
                <td className="py-3 pr-4">{order.user_id}</td>
                <td className="py-3 pr-4">
                  {order.create_at.toLocaleString("ko-KR", {
                    timeZone: "Asia/Seoul",
                  })}
                </td>
                <td className="py-3 pr-4">{order.order_summary}</td>
                <td className="py-3 pr-4">
                  {order.total_price.toLocaleString("ko-KR")}원
                </td>
              </tr>
            ))}
            {/* 검색에 맞는 주문이 없을 때 */}
            {selectedOrders.length === 0 && (
              <tr>
                <td colSpan={5} className="py-2">
                  해당하는 주문 건이 없습니다.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="flex items-center gap-3 mt-3">
        <button
          className="btn"
          onClick={() => setCurrentPage(currentPage - 1)}
          disabled={currentPage === 1}
        >
          이전
        </button>
        {selectedOrders.length !== 0 && (
          <p>
            {currentPage} / {totalPages}
          </p>
        )}
        <button
          className="btn"
          onClick={() => setCurrentPage(currentPage + 1)}
          disabled={currentPage === totalPages || selectedOrders.length === 0}
        >
          다음
        </button>
      </div>
    </div>
  );
}
