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
  const { id } = await params;
  const user = await getUserById(Number(id));
  if (!user) return <p>회원정보를 찾을 수 없습니다.</p>;
  return (
    <article>
      <UserForm action={updateUser} user={user} />
    </article>
  );
}
