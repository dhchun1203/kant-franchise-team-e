"use client";

import { useActionState } from "react";
import { deleteUser } from "@/app/users/actions";
import { passwordCheck } from "@/lib/passwordCheck";
// import Link from "next/link";

export default function DeleteUserForm({ id }: { id: number }) {
  const [state, formAction, pending] = useActionState(deleteUser, "");
  return (
    <form action={formAction}>
      {/* 삭제 대상 회원 id를 서버로 전달 */}
      <input type="hidden" name="id" value={id} />
      {/* 탈퇴 안내 문구 */}
      <p>탈퇴하시겠습니까?</p>
      <p>본인 확인을 위해 현재 비밀번호를 입력하세요.</p>
      <div>
        <label>
          비밀번호
          <input type="password" name="password" required />
        </label>
      </div>
      <button type="submit" disabled={pending}>
        {pending ? "처리 중" : "회원 탈퇴"}
      </button>
      {/* <Link href="">
        회원 유지(마이페이지 홈으로)
      </Link> */}
      <p>{state}</p>
    </form>
  );
}
