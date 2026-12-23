// 회원정보 삭제 페이지

import { getUserById } from "@/lib/users";
import DeleteUserForm from "@/components/DeleteUserForm";
import { requireLogin } from "@/lib/auth";

export default async function DeleteUserPage({
  params,
}: PageProps<"/users/[id]/delete">) {
  // 로그인이 되어있어야 접근 가능
  await requireLogin();
  const { id } = await params;
  return (
    <article>
      <DeleteUserForm id={Number(id)} />
    </article>
  );
}
