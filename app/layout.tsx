import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteNav } from "@/components/layout/site-nav";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "AX 기반 업무 리디자인 플랫폼",
    template: "%s | AX 업무 리디자인",
  },
  description:
    "AI를 활용한 업무 자동화 사례와 워크플로우 설계로 생산성 혁신을 경험하세요.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ko"
      className={`${geistSans.variable} ${geistMono.variable} min-h-dvh scroll-smooth antialiased`}
    >
      <body className="min-h-dvh bg-background font-sans text-foreground">
        <main className="flex min-h-dvh flex-col">
          <SiteNav />
          <div className="flex min-h-0 flex-1 flex-col">{children}</div>
        </main>
      </body>
    </html>
  );
}
