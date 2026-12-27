// 회원정보 삭제 페이지

import DeleteUserForm from "@/components/DeleteUserForm";
import { requireLogin } from "@/lib/auth";

export default async function DeleteUserPage({
  params,
}: PageProps<"/users/[id]/delete">) {
  // 로그인이 되어있어야 접근 가능
  await requireLogin();
  // 주소의 [id] 값을 꺼낸다
  const { id } = await params;
  return (
    <article className="mx-auto max-w-md py-6">
      <h1 className="page-title">회원 탈퇴</h1>
      <DeleteUserForm id={Number(id)} />
    </article>
  );
}
