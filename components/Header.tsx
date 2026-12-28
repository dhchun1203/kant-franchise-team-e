import { logoutUser } from "@/app/users/actions";
import CartLink from "@/components/CartLink";
import Logo from "@/components/Logo";
import { getCurrentUserId, isAdmin } from "@/lib/auth";
import Link from "next/link";

// 로그인 상태에 따라 보이는 링크가 달라진다
export default async function Header() {
  // 지금 로그인한 회원의 번호. 로그인 전이면 null
  const userId = await getCurrentUserId();
  // 관리자 링크를 보여 줄지 정한다
  const admin = await isAdmin();
  return (
    <header className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4 pt-4 md:px-6">
      {/* 로고를 누르면 메인 화면으로 간다 */}
      <Link href="/">
        <Logo />
      </Link>
      <nav className="flex md:mr-auto">
        <Link href="/" className="nav-link">
          메뉴
        </Link>
        <CartLink />
      </nav>
      {/* 로그인 전이면 로그인과 회원가입, 로그인했으면 로그아웃을 보여 준다 */}
      {!userId ? (
        <div className="-ml-3 flex items-center md:ml-0">
          <div>
            <Link href="/users/login" className="nav-link">
              {" "}
              로그인{" "}
            </Link>
          </div>
          <div>
            <Link href="/users/new" className="nav-link">
              {" "}
              회원가입{" "}
            </Link>
          </div>
        </div>
      ) : (
        <div className="-ml-3 flex items-center md:ml-0">
          <Link href="/mypage" className="nav-link">
            마이페이지
          </Link>
          {/* 관리자에게만 보인다. && 왼쪽이 true일 때만 오른쪽을 그린다. */}
          {admin && (
            <Link href="/admin" className="nav-link">
              관리자
            </Link>
          )}
          <form action={logoutUser}>
            <button className="nav-link">로그아웃</button>
          </form>
        </div>
      )}
    </header>
  );
}
