# 天氣預報 Weather Demo

天氣查詢應用：搜尋地點、查看目前天氣狀況與未來 7 天天氣預報，並妥善處理 Loading 與 Error 狀態。

**🌐 線上 Demo**：https://weather-demo-48umqt4pz-pizza2025010.vercel.app/

> 手機瀏覽器打開後可安裝到桌面（iOS：Safari 分享 → 加入主畫面；Android：Chrome 選單 → 安裝應用程式）。

## 技術棧

- **Next.js 16**（App Router）+ **TypeScript** + **Tailwind CSS v4**
- **TanStack Query**：伺服器狀態管理（快取、Loading、Error、重試）
- **Open-Meteo API**：免費、無需 API Key 的天氣與地理編碼服務

## 功能

- 🔍 地點搜尋（300ms 防抖自動完成，支援鍵盤操作）
- 📍 瀏覽器定位，自動顯示當地天氣（失敗時改引導搜尋，不阻塞）
- 🌡️ 目前天氣：溫度、體感、濕度、風速、降水量
- 📅 7 天天氣預報：天氣狀況、最高/最低溫、降水機率
- ⏳ Loading 骨架屏（版面與實際內容一致，避免跳動）
- ❌ 錯誤處理：網路錯誤、HTTP 錯誤、搜尋無結果、定位失敗各有明確提示與重試途徑
- 📲 PWA：可安裝到手機桌面（standalone 模式），含安裝引導提示

## 架構說明

```
src/
├── app/                  # App Router：layout（Providers）、page、error 邊界
│   ├── manifest.ts       # Web App Manifest（→ /manifest.webmanifest）
│   └── apple-icon.png    # iOS 主畫面圖示（180×180，Next.js 自動注入 link）
├── components/           # 純展示元件，不直接碰 API
│   ├── SearchBar.tsx     # 搜尋列 + 自動完成下拉選單
│   ├── CurrentWeather.tsx
│   ├── ForecastList.tsx
│   ├── StatusView.tsx    # 統一的錯誤/提示畫面
│   ├── WeatherSkeleton.tsx
│   └── InstallHint.tsx   # PWA 安裝引導（僅客戶端渲染、僅觸控裝置顯示）
├── hooks/                # 業務邏輯層，元件與資料解耦
│   ├── useGeocoding.ts   # 地點搜尋（防抖 + keepPreviousData）
│   ├── useWeather.ts     # 天氣查詢（cache key = 經緯度，依錯誤型別決定重試）
│   └── useDebouncedValue.ts
├── lib/
│   ├── api/              # API 整合層
│   │   ├── client.ts     # fetch 封裝：統一轉換為 ApiRequestError
│   │   ├── config.ts     # base URL 環境變數
│   │   ├── geocoding.ts  # Open-Meteo Geocoding + 反向地理編碼
│   │   └── weather.ts    # Open-Meteo Forecast（目前天氣 + 7 日預報）
│   └── utils/weather.ts  # WMO 天氣代碼映射、日期格式化等純函數
├── types/weather.ts      # 共享型別定義
└── public/icons/         # PWA 圖示（192/512 + maskable，源檔在 assets-src/）
```

設計決策：

- **狀態管理分層**：伺服器狀態（快取/Loading/Error/重試）交給 TanStack Query；
  UI 狀態（搜尋輸入、選取地點）留在 React hooks，兩者職責分離。
- **錯誤處理單一入口**：API 層把網路錯誤、HTTP 錯誤、JSON 解析錯誤統一轉為
  `ApiRequestError`，上層只需處理一種錯誤型別；重試策略依錯誤性質區分
  （網路錯誤重試 1 次、HTTP 4xx 不重試）。
- **元件純展示化**：資料經 hooks 注入元件，展示元件可獨立理解與重用。
- **快取設計**：以經緯度作為 query key，切換回已查過的地點立即命中快取
  （staleTime 5 分鐘）。
- **PWA 安裝性**：manifest 由 `app/manifest.ts` 檔案慣例產生；依官方指南，
  現代瀏覽器（含 iOS 16.4+）只需「有效 manifest + HTTPS」即可安裝，
  故未引入 service worker（避免快取造成的舊天氣資料問題）。
  `InstallHint` 以 `useSyncExternalStore` 讀取瀏覽器環境
  （standalone 模式 / 觸控裝置），並以 `next/dynamic` 的 `ssr: false`
  避免 hydration 不一致。

## 本地開發

```bash
npm install
npm run dev
```

開啟 http://localhost:3000

天氣資料來自 [Open-Meteo](https://open-meteo.com/)，無需申請 API Key；
base URL 可透過環境變數覆寫（見 `.env.example`）。

## 部署到 Vercel

專案已包含 `vercel.json`（framework: nextjs）。最簡單的方式：

```bash
npx vercel          # 預覽部署
npx vercel --prod   # 正式部署
```

或在 [Vercel Dashboard](https://vercel.com/new) 匯入此 Git repository，
會自動偵測 Next.js 並完成建置。

## 安裝到手機桌面（PWA）

部署到 HTTPS 網址後：

- **Android（Chrome）**：瀏覽器選單（⋮）→「安裝應用程式」，或等瀏覽器自動彈出安裝提示
- **iOS（Safari）**：分享按鈕 →「加入主畫面」

安裝後以獨立視窗運行（無瀏覽器地址列），圖示與名稱取自 Web App Manifest。

> 國內網路無法直連 `*.vercel.app`，如需國內可訪問可在 Vercel
> Settings → Domains 綁定自訂域名（建議走 Cloudflare DNS）。

## 驗證

```bash
npm run lint   # ESLint
npm run build  # 正式建置
```
