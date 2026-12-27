// 브라우저에서 움직이는 컴포넌트라는 표시
"use client";

import { useActionState } from "react";
import { deleteUser } from "@/app/users/actions";

export default function DeleteUserForm({ id }: { id: number }) {
  // state: 결과, formAction: 폼에 연결할 함수, 세 번째: 처리 중인지
  const [state, formAction, pending] = useActionState(deleteUser, "");
  return (
    <form action={formAction} className="flex flex-col gap-5">
      {/* 삭제 대상 회원 id를 서버로 전달 */}
      <input type="hidden" name="id" value={id} />
      {/* 탈퇴 안내 문구 */}
      <p className="text-lg font-semibold">탈퇴하시겠습니까?</p>
      <p>본인 확인을 위해 현재 비밀번호를 입력하세요.</p>
      <div>
        <label className="field">
          비밀번호
          <input type="password" name="password" required className="input" />
        </label>
      </div>
      {/* 처리 중에는 버튼을 막아 두 번 눌리지 않게 한다 */}
      <button type="submit" disabled={pending} className="btn-main">
        {pending ? "처리 중" : "회원 탈퇴"}
      </button>
      <p className="font-semibold text-brand">{state}</p>
      {/* <Link href="">
        회원 유지(마이페이지 홈으로)
      </Link> */}
    </form>
  );
}
