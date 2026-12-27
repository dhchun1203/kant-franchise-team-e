// 관리자 페이지(/admin)
import Link from "next/link";
import AdminOnly from "@/components/admin/AdminOnly";
import BadgeRulseForm from "@/components/admin/BadgeRulesForm";
import MenuTable from "@/components/admin/MenuTable";
import Pagination from "@/components/admin/Pagination";
import SummaryCards from "@/components/admin/SummaryCards";
import DailySummary from "@/components/DailySummary";
import OrderList from "@/components/OrderList";
import SalesCharts from "@/components/SalesCharts";
import { getAdminSummary } from "@/lib/admin";
import { getBadgeRules, getMenus } from "@/lib/menus";

// 한 페이지에 보여 줄 메뉴 수
const PAGE_SIZE = 10;

// searchParams에 주소의 ? 뒤 값이 들어 있다. 예) /admin?q=라떼&page=2
export default async function AdminPage({ searchParams }: PageProps<"/admin">) {
  // searchParams는 Promise라서 await으로 꺼낸다.
  const { q, page } = await searchParams;

  return (
    <div>
      <h1 className="page-title">관리자</h1>
      {/* 관리자가 아니면 안쪽 내용 대신 안내 문구가 나온다. */}
      <AdminOnly>
        <p>메뉴의 가격, 영양, 품절을 관리하는 화면입니다.</p>
        {/* 회원 목록 페이지로 가는 링크 */}
        <Link href="/admin/users" className="btn my-4">
          회원 관리
        </Link>
        {/* 검색어가 없으면 빈 글자, 페이지가 없거나 숫자가 아니면 1을 넘긴다. */}
        <AdminContent
          keyword={String(q ?? "").trim()}
          page={Number(page) || 1}
        />
      </AdminOnly>
    </div>
  );
}

// AdminContent가 받는 props의 모양
type AdminContentProps = {
  keyword: string;
  page: number;
};

// 관리자일 때만 DB를 읽도록 안쪽을 따로 나눈다.
async function AdminContent({ keyword, page }: AdminContentProps) {
  // DB에서 메뉴 전체를 읽는다. 홈 화면에서 쓰는 함수를 그대로 쓴다.
  const menus = await getMenus();
  // DB에서 배지 기준 한 줄을 읽는다.
  const rules = await getBadgeRules();
  // DB에서 전체 회원 수와 상품 수를 읽는다.
  const summary = await getAdminSummary();

  // 1. 검색: 이름이나 브랜드에 검색어가 들어 있는 메뉴만 남긴다. (대소문자는 구분하지 않는다)
  const found = menus.filter((menu) =>
    (menu.brand + " " + menu.name)
      .toUpperCase()
      .includes(keyword.toUpperCase()),
  );

  // 2. 전체 페이지 수. 21개면 2.1을 올림해서 3페이지. 결과가 없어도 최소 1페이지는 둔다.
  const totalPages = Math.max(1, Math.ceil(found.length / PAGE_SIZE));
  // 주소에 없는 페이지 번호를 넣어도 1~ totalPages 안으로 맞춘다.
  const currentPage = Math.min(Math.max(1, Math.trunc(page)), totalPages);

  // 3. 이번 페이지에 보여 줄 만큼만 잘라 낸다. 2페이지면 10번째부터 20번째 앞까지
  const start = (currentPage - 1) * PAGE_SIZE;
  const visible = found.slice(start, start + PAGE_SIZE);

  return (
    <div className="flex flex-col gap-6">
      {/* 요약 카드 */}
      <SummaryCards summary={summary} />
      {/* 오늘 주문 건수와 매출액 */}
      <DailySummary />
      {/* 매출 차트 3개 */}
      <SalesCharts />
      {/* 전체 주문 내역 */}
      <OrderList />

      {/* 배지 기준 폼 */}
      <BadgeRulseForm rules={rules} />

      {/* 검색 폼. action이 주소라서, 제출하면 /admin?q=검색어로 이동한다. */}
      <form action="/admin" className="flex gap-2 max-w-md">
        <input
          className="input"
          name="q"
          defaultValue={keyword}
          placeholder="브랜드나 메뉴 이름"
          aria-label="메뉴 검색"
        />
        <button type="submit" className="btn shrink-0">
          검색
        </button>
      </form>

      {/* 메뉴 등록 페이지로 가는 링크 */}
      <Link href="/admin/menus/new" className="btn-main self-start">
        메뉴 등록
      </Link>
      {/* 메뉴 관리 표 */}
      <MenuTable menus={visible} total={found.length} />
      {/* 페이지 번호 */}
      <Pagination
        keyword={keyword}
        page={currentPage}
        totalPages={totalPages}
      />
    </div>
  );
}
