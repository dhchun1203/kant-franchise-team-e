import type { Metadata } from "next";
import { Noto_Sans_KR, Jua } from "next/font/google";
// 모든 화면에 적용할 CSS
import "@/app/globals.css";
import { CartProvider } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import TopButton from "@/components/TopButton";

// 제목 글꼴. globals.css의 --font-display가 이 이름(--font-jua)을 쓴다
const jua = Jua({ weight: "400", variable: "--font-jua", preload: false });
// 본문 글꼴
const noto = Noto_Sans_KR({
  weight: ["400", "600", "700"],
  variable: "--font-noto",
  preload: false,
});

// 브라우저 탭 제목과 사이트 설명
export const metadata: Metadata = {
  title: "알고잇, 나에게 딱 맞는 한 끼",
  description: "옵션을 조합해 저당, 고단백 메뉴를 주문하는 사이트",
};

// 모든 페이지를 감싸는 공통 틀. children 자리에 각 페이지가 들어온다
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" className={`${jua.variable} ${noto.variable}`}>
      <body className="flex min-h-screen flex-col">
        {/* 장바구니는 모든 화면이 같이 쓰도록 맨 바깥에서 감싼다. */}
        <CartProvider>
          {/* 모든 화면 위에 보이는 메뉴 줄 */}
          <Header />
          {/* 각 페이지의 내용이 들어오는 자리 */}
          <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 md:px-6">
            {children}
          </main>
        </CartProvider>
        <Footer />
        <TopButton />
      </body>
    </html>
  );
}
