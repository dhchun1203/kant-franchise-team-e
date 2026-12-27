"use client";

import { OrderSummary } from "@/lib/types";
import { useState } from "react";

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
      회원번호 검색
      <input
        value={selectedUserId === 0 ? "" : selectedUserId}
        onChange={(e) => {
          setSelectedUserId(Number(e.target.value));
          setCurrentPage(1);
        }}
        type="number"
      ></input>
      <button
        onClick={() => {
          setSelectedUserId(0);
          setCurrentPage(1);
        }}
      >
        전체보기
      </button>
      <table>
        <thead>
          <tr>
            <th>주문번호</th>
            <th>회원번호</th>
            <th>주문일시</th>
            <th>주문내역</th>
            <th>주문금액</th>
          </tr>
        </thead>
        <tbody>
          {paginatedOrders.map((order) => (
            <tr key={order.order_id}>
              <td>{order.order_id}</td>
              <td>{order.user_id}</td>
              <td>
                {order.create_at.toLocaleString("ko-KR", {
                  timeZone: "Asia/Seoul",
                })}
              </td>
              <td>{order.order_summary}</td>
              <td>{order.total_price.toLocaleString("ko-KR")}원</td>
            </tr>
          ))}
          {selectedOrders.length === 0 && (
            <tr>
              <td colSpan={5}>해당하는 주문 건이 없습니다.</td>
            </tr>
          )}
        </tbody>
      </table>
      <button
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
        onClick={() => setCurrentPage(currentPage + 1)}
        disabled={currentPage === totalPages || selectedOrders.length === 0}
      >
        다음
      </button>
    </div>
  );
}
