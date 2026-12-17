import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "프랜차이즈 커스텀 주문 앱",
    description: "칸트 1차 프로젝트",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="ko">
            <body>{children}</body>
        </html>
    );
}
