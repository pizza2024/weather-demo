import type { MetadataRoute } from "next";

/**
 * Web App Manifest（Next.js 檔案慣例：app/manifest.ts → /manifest.webmanifest）
 * 讓瀏覽器可以把網站安裝到手機桌面，以獨立視窗（standalone）模式運行。
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "天氣預報 Weather Demo",
    short_name: "天氣預報",
    description: "搜尋地點，查看目前天氣與未來 7 天天氣預報",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#e0f2fe",
    theme_color: "#0ea5e9",
    lang: "zh-Hant",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/icon-maskable-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icons/icon-maskable-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
