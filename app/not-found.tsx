import Link from "next/link";

// 없는 주소이거나 notFound()를 부르면 나오는 화면
export default function NotFoundPage() {
  return (
    <div className="flex flex-col items-center gap-6 py-20 text-center">
      <h1 className="text-3xl">없는 페이지예요.</h1>
      {/* 메인 화면으로 가는 링크 */}
      <Link href="/" className="btn-main">
        메뉴로 돌아가기
      </Link>
    </div>
  );
}
