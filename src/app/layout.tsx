import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import "./globals.css";

const letters = localFont({
  src: "../fonts/titles.woff2",
  weight: "500",
  variable: "--font-letters",
  display: "block",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  // The address of this site. The picture for shared links needs it, see README.md.
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title: { default: "ice3tier · 开源的自托管 Mesh VPN", template: "%s · ice3tier" },
  description: "用 ice3tier 把异地设备连成一个私网。纯 Rust 网络核心支持 NAT 穿透、自建中继和端到端加密，可在 Linux、macOS 和 Windows 上运行。",
  openGraph: { type: "website", locale: "zh_CN", siteName: "ice3tier" },
};

/** --canvas in globals.css. */
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf9f5" },
    { media: "(prefers-color-scheme: dark)", color: "#1f1e1d" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className={letters.variable} data-scroll-behavior="smooth">
      <body className="flex min-h-dvh flex-col">
        <a href="#main" className="absolute top-3 left-3 z-10 rounded-md bg-card px-4 py-2 not-focus:sr-only">跳到正文</a>
        <Header />
        <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
