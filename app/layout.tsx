import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import { CartProvider } from "@/context/CartContext";

export const metadata: Metadata = {
    title: "프랜차이즈 커스텀 주문 앱",
    description: "칸트 1차 프로젝트",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="ko">
            <body>
                {/* 장바구니는 모든 화면이 같이 쓰도록 맨 바깥에서 감싼다. */}
                <CartProvider>
                    {/* 모든 화면 위에 보이는 메뉴 줄 */}
                    <Header />
                    {/* 각 페이지의 내용이 들어오는 자리 */}
                    <main>{children}</main>
                </CartProvider>
            </body>
        </html>
    );
}
