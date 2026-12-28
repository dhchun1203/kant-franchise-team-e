import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-10 w-full bg-[#3E704E] text-[#D5E2D6]">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6">
        <div className="flex flex-col items-start justify-between gap-8 sm:flex-row sm:gap-4 lg:gap-8">
          {/* 브랜드 및 서비스 소개 */}
          <div className="flex flex-col gap-1.5">
            <h1 className="text-white text-3xl">알고잇</h1>
            <p className="text-[#CDE77D]">나에게 딱 맞는 한 끼</p>
            <p className="text-sm">
              알고 먹는 즐거움, 나만의 메뉴를 만나보세요.
            </p>
          </div>
          {/* 서비스 바로가기 */}
          <div>
            <h3 className="font-bold mb-2">서비스 바로가기</h3>
            <nav className="flex flex-col gap-1">
              <Link href="/" className="text-sm hover:text-white">
                · 메뉴 둘러보기
              </Link>
              <Link href="/cart" className="text-sm hover:text-white">
                · 장바구니
              </Link>
              <Link href="/mypage" className="text-sm hover:text-white">
                · 마이페이지
              </Link>
            </nav>
          </div>
          {/* 프로젝트 정보 */}
          <div className="flex flex-col gap-1">
            <h3 className="font-bold mb-1.5">프로젝트 정보</h3>
            <p className="text-sm">· KANT AX 3기</p>
            <p className="text-sm">· Team E</p>
            <p className="text-sm">· 이승훈, 이지혜, 전대환</p>
          </div>
        </div>
        {/* 구분선 */}
        <hr className="my-6 border-white/20" />
        {/*저작권 표시 */}
        <div>
          <p className="text-sm">© 2026 알고잇</p>
        </div>
      </div>
    </footer>
  );
}
