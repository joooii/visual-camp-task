import type { Metadata } from "next";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
export const metadata: Metadata = {
  title: "천지문 | 시선으로 발견하는 나의 읽기 습관",
  description:
    "시선추적 기반 수능 국어 비문학 학습 앱 천지문. 읽기 과정을 살펴보고 읽기 습관 진단 이벤트를 체험하세요.",
  icons: { icon: "/images/logo.webp" },
};
export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body>
        <div id="top">
          <Header />
          {children}
          <Footer />
          <ScrollToTopButton />
        </div>
      </body>
    </html>
  );
}
