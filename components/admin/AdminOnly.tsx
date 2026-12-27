// 관리자에게 안쪽 내용을 보여 주는 컴포넌트. 관리자 페이지마다 이걸로 감싼다.
import Link from "next/link";
import { isAdmin } from "@/lib/auth";

// 부모가 넘겨주는 props의 모양. 감싼 안쪽 내용이 children으로 들어온다.
type AdminOnlyProps = {
  children: React.ReactNode;
};

// DB와 쿠키를 읽어야 해서 "use client"를 쓰지 않는 Server Component로 둔다.
export default async function AdminOnly({ children }: AdminOnlyProps) {
  // 지금 로그인한 회원이 관리자인지
  const admin = await isAdmin();

  // 로그인 전이거나 일반 회원이면 안내만 보여 주고 끝낸다.
  if (!admin) {
    return (
      <p>
        관리자만 볼 수 있습니다.{" "}
        <Link href="/users/login" className="text-brand underline">
          로그인
        </Link>
      </p>
    );
  }

  // 관리자면 안쪽 내용을 그대로 보여 준다.
  return <>{children}</>;
}
