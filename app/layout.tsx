import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "점심 메뉴 추천 게임",
  description: "재미있고 긴장감 넘치는 점심 메뉴 선정 게임",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
