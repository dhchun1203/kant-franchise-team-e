// 관리자 회원 목록 페이지(/admin/users)
import Link from "next/link";
import AdminOnly from "@/components/admin/AdminOnly";
import { getUsers } from "@/lib/users";

// searchParams에 주소의 ? 뒤 값이 들어 있다. 예) /admin/users?q=김
export default async function AdminUsersPage({
  searchParams,
}: PageProps<"/admin/users">) {
  // searchParams는 Promise라서 await으로 꺼낸다.
  const { q } = await searchParams;
  return (
    <div>
      {/* 관리자 페이지로 돌아가는 링크 */}
      <Link href="/admin" className="nav-link -ml-3">
        &larr; 관리자
      </Link>
      <h1 className="page-title mt-1">회원 관리</h1>
      <AdminOnly>
        <UserList keyword={String(q ?? "").trim()} />
      </AdminOnly>
    </div>
  );
}
// UserList가 받는 props의 모양
type UserListProps = {
  keyword: string;
};
// 회원 정보는 관리자일 때만 읽도록 안쪽을 따로 나눈다.
async function UserList({ keyword }: UserListProps) {
  // DB에서 회원 전체를 읽는다. lib/users.ts에 이미 있는 함수다.
  const users = await getUsers();
  // 이름이나 이메일에 검색어가 들어 있는 회원만 남긴다.
  const found = users.filter((user) =>
    (user.user_name + " " + user.email)
      .toUpperCase()
      .includes(keyword.toUpperCase()),
  );
  return (
    <section className="box">
      {/* 검색 폼. 제출하면 /admin/users?q=검색어 로 이동한다. */}
      <form action="/admin/users" className="flex gap-2 max-w-md">
        <input
          className="input"
          name="q"
          defaultValue={keyword}
          placeholder="이름이나 이메일"
          aria-label="회원 검색"
        />
        <button type="submit" className="btn shrink-0">
          검색
        </button>
      </form>
      <p className="text-sm my-3">총 {found.length}명</p>
      {/* 검색에 맞는 회원이 없을 때 */}
      {found.length === 0 && <p>검색 결과가 없습니다.</p>}
      {/* 표가 화면보다 넓으면 옆으로 밀어 볼 수 있게 */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm whitespace-nowrap">
          <thead>
            <tr className="border-b border-line text-left">
              <th className="py-3 pr-4">번호</th>
              <th className="py-3 pr-4">이름</th>
              <th className="py-3 pr-4">이메일</th>
              <th className="py-3 pr-4">구분</th>
              <th className="py-3 pr-4">상세</th>
            </tr>
          </thead>
          <tbody>
            {/* user에는 password도 들어 있다. 화면에는 절대 쓰지 않는다. */}
            {found.map((user) => (
              <tr className="border-b border-line" key={user.user_id}>
                <td className="py-3 pr-4">{user.user_id}</td>
                <td className="py-3 pr-4">{user.user_name}</td>
                <td className="py-3 pr-4">{user.email}</td>
                <td className="py-3 pr-4">
                  {user.role === "admin" ? "관리자" : "일반 회원"}
                </td>
                <td className="py-3 pr-4">
                  <Link
                    className="text-brand underline"
                    href={"/admin/users/" + user.user_id}
                  >
                    보기
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
