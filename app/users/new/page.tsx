// 회원가입 페이지
import UserForm from "@/components/UserForm";
import { createUser } from "@/app/users/actions";
import Link from "next/link";

export default function NewUserPage() {
  return (
    <article>
      <h1>회원가입</h1>
      <div>
        <UserForm action={createUser} />
      </div>
      <div>
        <p>이미 회원이면</p>
        <Link href="/users/login">로그인</Link>
      </div>
    </article>
  );
}
