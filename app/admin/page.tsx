// 관리자 페이지(/admin)
import AdminOnly from "@/components/admin/AdminOnly";

export default function AdminPage() {
  return (
    <div>
      <h1>관리자</h1>
      {/* 관리자가 아니면 왼쪽 내용 대신 안내 문구가 나온다. */}
      <AdminOnly>
        <p>메뉴의 가격, 영양, 품질을 관리하는 화면입니다.</p>
      </AdminOnly>
    </div>
  );
}
