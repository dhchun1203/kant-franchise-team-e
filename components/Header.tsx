import { logoutUser, loginUser } from "@/app/users/actions";
import { getCurrentUserId } from "@/lib/auth";
import Link from "next/link";

export default async function Header() {
  const userId = await getCurrentUserId();
  return (
    <div>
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
          <div>내 정보(마이페이지) 버튼 추가 예정</div>
          <form action={logoutUser}>
            <button>로그아웃</button>
          </form>
        </div>
      )}
    </div>
  );
}
