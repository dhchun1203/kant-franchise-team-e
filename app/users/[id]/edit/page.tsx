// 회원정보 수정 페이지
import UserForm from "@/components/UserForm";
import { updateUser } from "@/app/users/actions";
import { getUserById } from "@/lib/users";
import { requireLogin } from "@/lib/auth";

export default async function UpdateUserPage({
  params,
}: PageProps<"/users/[id]/edit">) {
  // 로그인이 되어있어야 접근 가능
  await requireLogin();
  // 주소의 [id] 값을 꺼낸다
  const { id } = await params;
  // 번호로 회원 정보를 읽는다
  const user = await getUserById(Number(id));
  if (!user) return <p>회원정보를 찾을 수 없습니다.</p>;
  return (
    <article className="mx-auto max-w-md py-6">
      <h1 className="page-title">회원정보 수정</h1>
      {/* user를 넘기면 수정 폼이 된다 */}
      <UserForm action={updateUser} user={user} />
    </article>
  );
}
