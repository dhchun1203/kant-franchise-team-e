// 브라우저에서 움직이는 컴포넌트라는 표시
"use client";

import LoginForm from "@/components/LoginForm";
import Link from "next/link";

// 로그인 페이지
export default function loginPage() {
  return (
    <article className="mx-auto max-w-md py-6">
      <h1 className="page-title">로그인 페이지</h1>
      <LoginForm />
      <Link href="/" className="nav-link mt-4 -ml-3">
        홈으로
      </Link>
    </article>
  );
}
