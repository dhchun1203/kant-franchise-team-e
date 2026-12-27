// 회원가입 페이지
import UserForm from "@/components/UserForm";
import { createUser } from "@/app/users/actions";
import Link from "next/link";

export default function NewUserPage() {
  return (
    <article className="mx-auto max-w-md py-6">
      <h1 className="page-title">회원가입</h1>
      <div>
        {/* user를 넘기지 않으면 가입 폼이 된다 */}
        <UserForm action={createUser} />
      </div>
      <div className="mt-4 flex items-center gap-1">
        <p>이미 회원이면</p>
        <Link href="/users/login" className="nav-link">
          로그인
        </Link>
      </div>
    </article>
  );
}
