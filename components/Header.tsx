import { logoutUser, loginUser } from "@/app/users/actions";
import { getCurrentUserId, isAdmin } from "@/lib/auth";
import Link from "next/link";
import CartLink from "@/components/CartLink";

export default async function Header() {
  const userId = await getCurrentUserId();
  // 관리자 링크를 보여 줄지 정한다.
  const admin = await isAdmin();
  return (
    <div>
      <nav>
        <Link href="/">메뉴</Link> | <CartLink />
        {/* 관리자에게만 보인다. && 왼쪽이 true일 때만 오른쪽을 그린다. */}
        {admin && (
          <>
            {" "}
            | <Link href="/admin">관리자</Link>
          </>
        )}
      </nav>
      {!userId ? (
        <div className="flex">
          <div>
            <Link href="/users/login"> 로그인 </Link>
          </div>
          <div>
            <Link href="/users/new"> 회원가입 </Link>
          </div>
        </div>
      ) : (
        <div className="flex">
          <div>
            <Link href="/mypage"> 마이페이지 </Link>
          </div>
          <form action={logoutUser}>
            <button>로그아웃</button>
          </form>
        </div>
      )}
    </div>
  );
}
