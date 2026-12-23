"use client";

import LoginForm from "@/components/LoginForm";
import Link from "next/link";

// 로그인 페이지
export default function loginPage() {
  return (
    <article>
      <h1>로그인 페이지</h1>
      <LoginForm />
      <Link href="/">홈으로</Link>
    </article>
  );
}
