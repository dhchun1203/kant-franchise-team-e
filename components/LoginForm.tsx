// 브라우저에서 움직이는 컴포넌트라는 표시
"use client";

import { useActionState } from "react";
import { loginUser } from "@/app/users/actions";

export default function LoginForm() {
  // state: 결과, formAction: 폼에 연결할 함수, 세 번째: 처리 중인지
  const [state, formAction, pending] = useActionState(loginUser, "");
  return (
    // 제출하면 formAction이 실행된다
    <form action={formAction} className="flex flex-col gap-5">
      <div>
        <label className="field">
          이메일
          <input type="email" name="email" required className="input" />
        </label>
      </div>
      <div>
        <label className="field">
          비밀번호
          <input
            type="password"
            name="password"
            required
            minLength={4}
            className="input"
          />
        </label>
      </div>
      {/* 처리 중에는 버튼을 막아 두 번 눌리지 않게 한다 */}
      <button type="submit" disabled={pending} className="btn-main">
        {pending ? "로그인 중..." : "로그인"}
      </button>
      {/* Server Action이 돌려준 안내 문구 */}
      <p className="font-semibold text-brand">{state}</p>
    </form>
  );
}
