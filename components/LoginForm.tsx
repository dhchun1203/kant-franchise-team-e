"use client";

import { useActionState } from "react";
import { loginUser } from "@/app/users/actions";

export default function LoginForm() {
  const [state, formAction, pending] = useActionState(loginUser, "");
  return (
    <form action={formAction}>
      <div>
        <label>
          이메일
          <input type="email" name="email" required />
        </label>
      </div>
      <div>
        <label>
          비밀번호
          <input type="password" name="password" required minLength={4} />
        </label>
      </div>
      <button type="submit" disabled={pending}>
        {pending ? "로그인 중..." : "로그인"}
      </button>
      <p>{state}</p>
    </form>
  );
}
