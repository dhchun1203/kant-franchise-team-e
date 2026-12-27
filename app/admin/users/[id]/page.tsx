// 관리자 회원 상세 페이지(/admin/users/[id])
import Link from "next/link";
import { notFound } from "next/navigation";
import AdminOnly from "@/components/admin/AdminOnly";
import { getUserById } from "@/lib/users";
// params에 주소의 [id] 값이 들어 있다.
export default async function AdminUserPage({
  params,
}: PageProps<"/admin/users/[id]">) {
  // params는 Promise라서 await으로 꺼낸다.
  const { id } = await params;
  return (
    <div>
      {/* 회원 목록으로 돌아가는 링크 */}
      <Link href="/admin/users" className="nav-link -ml-3">
        &larr; 회원 관리
      </Link>
      <h1 className="page-title mt-1">회원 상세</h1>
      <AdminOnly>
        {/* 주소 값은 글자라서 숫자로 바꿔 넘긴다. */}
        <UserDetail id={Number(id)} />
      </AdminOnly>
    </div>
  );
}
// UserDetail이 받는 props의 모양
type UserDetailProps = {
  id: number;
};
// 회원 정보는 관리자일 때만 읽도록 안쪽을 따로 나눈다.
async function UserDetail({ id }: UserDetailProps) {
  // 주소에 숫자가 아닌 값이 오면 404 화면을 보여 준다.
  if (!Number.isInteger(id)) notFound();
  const user = await getUserById(id);
  // 없는 회원이어도 404 화면을 보여 준다.
  if (!user) notFound();
  return (
    // dl은 이름(dt)과 값(dd)을 짝지어 보여 주는 태그
    <dl className="box max-w-md grid grid-cols-[5rem_1fr] gap-y-2">
      <dt className="text-sm">번호</dt>
      <dd>{user.user_id}</dd>
      <dt className="text-sm">이름</dt>
      <dd>{user.user_name}</dd>
      <dt className="text-sm">이메일</dt>
      <dd>{user.email}</dd>
      <dt className="text-sm">구분</dt>
      <dd>{user.role === "admin" ? "관리자" : "일반 회원"}</dd>
      {/* 연락처와 주소는 비어 있을 수 있다. ?? 는 null일 때 오른쪽 값을 쓴다. */}
      <dt className="text-sm">연락처</dt>
      <dd>{user.phone ?? "없음"}</dd>
      <dt className="text-sm">주소</dt>
      <dd>{user.address ?? "없음"}</dd>
      <dt className="text-sm">가입일</dt>
      {/* 서버가 다른 나라에 있어도 한국 날짜로 보이게 timeZone을 정한다. */}
      <dd>
        {user.created_at.toLocaleDateString("ko-KR", {
          timeZone: "Asia/Seoul",
        })}
      </dd>
    </dl>
  );
}
