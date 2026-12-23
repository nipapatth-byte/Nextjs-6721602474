import type { Metadata } from "next";
import { Geist, Geist_Mono, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const notoSans = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["latin", "thai"],
});

export const metadata: Metadata = {
  title: "ร้านค้าของ Renji",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="  th"
      className={`${geistSans.variable} ${geistMono.variable} ${notoSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <nav>
          <Link href="/">หน้าแรก</Link>
          <Link href="/products">สินค้า</Link>
          <Link href="/about">เกี่ยวกับ</Link>
          <Link href="/contact">ติดต่อ</Link>
        </nav>
        {children}
        <footer className="p-4 bg-gray-200">2026 ร้านค้าของ Renji</footer>
      </body>
    </html>
  );
}
