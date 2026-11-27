import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "./providers";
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
  title: "天氣預報 Weather Demo",
  description:
    "搜尋地點、查看目前天氣與 7 天天氣預報。Next.js + TanStack Query + Open-Meteo",
  applicationName: "天氣預報",
  // iOS Safari「加入主畫面」的互補設定（manifest 之外仍需要）
  appleWebApp: {
    capable: true,
    title: "天氣預報",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
  },
};

// themeColor 透過 viewport export 設定（Next.js 慣例）
export const viewport: Viewport = {
  themeColor: "#0ea5e9",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="zh-Hant"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
