// 관리자 페이지(/admin)
import AdminOnly from "@/components/admin/AdminOnly";
import BadgeRulseForm from "@/components/admin/BadgeRulesForm";
import MenuTable from "@/components/admin/MenuTable";
import { getBadgeRules, getMenus } from "@/lib/menus";

export default function AdminPage() {
  return (
    <div>
      <h1>관리자</h1>
      {/* 관리자가 아니면 왼쪽 내용 대신 안내 문구가 나온다. */}
      <AdminOnly>
        <p>메뉴의 가격, 영양, 품질을 관리하는 화면입니다.</p>
        <AdminContent />
      </AdminOnly>
    </div>
  );
}

// 관리자일 때만 DB를 읽도록 안쪽을 따로 나눈다.
async function AdminContent() {
  // DB에서 메뉴 전체를 읽는다. 홈 화면에서 쓰는 함수를 그대로 쓴다.
  const menus = await getMenus();
  // DB에서 배지 기준 한 줄을 읽는다.
  const rules = await getBadgeRules();

  return (
    <div>
      {/* 배지 기준 폼 */}
      <BadgeRulseForm rules={rules} />
      {/* 메뉴 관리 표 */}
      <MenuTable menus={menus} />
    </div>
  );
}
