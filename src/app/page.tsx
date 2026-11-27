"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { SearchBar } from "@/components/SearchBar";
import { CurrentWeather } from "@/components/CurrentWeather";
import { ForecastList } from "@/components/ForecastList";
import { StatusView } from "@/components/StatusView";
import { WeatherSkeleton } from "@/components/WeatherSkeleton";
import { useWeather } from "@/hooks/useWeather";
import { reverseGeocode } from "@/lib/api/geocoding";
import { formatPlaceName } from "@/lib/utils/weather";
import type { GeoPlace } from "@/types/weather";

// 只在客戶端渲染（ssr: false），避免「已安裝與否」等瀏覽器環境資訊造成 hydration 不一致
const InstallHint = dynamic(
  () => import("@/components/InstallHint").then((m) => m.InstallHint),
  { ssr: false },
);

// null 表示定位請求仍在進行中；失敗（拒絕授權/不支援/逾時）不阻塞，改由搜尋
type LocationResult = "done" | "unavailable" | null;

export default function Home() {
  const [place, setPlace] = useState<GeoPlace | null>(null);
  const [locationResult, setLocationResult] = useState<LocationResult>(null);
  const weather = useWeather(place);

  // 進入頁面時嘗試以瀏覽器定位當地天氣；狀態只在非同步回呼中更新
  useEffect(() => {
    if (!("geolocation" in navigator)) {
      Promise.resolve().then(() => setLocationResult("unavailable"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const geo = await reverseGeocode(latitude, longitude);
        setPlace({
          id: 0,
          name: geo?.name ?? "目前位置",
          country: geo?.country ?? "",
          latitude,
          longitude,
        });
        setLocationResult("done");
      },
      () => setLocationResult("unavailable"),
      { timeout: 10_000 },
    );
  }, []);

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col gap-6 px-4 py-10">
      <header className="text-center">
        <h1 className="text-3xl font-bold text-slate-800">🌦️ 天氣預報</h1>
        <p className="mt-1 text-sm text-slate-500">
          搜尋地點，查看目前天氣與未來 7 天預報
        </p>
      </header>

      <SearchBar onSelect={setPlace} />

      <InstallHint />

      {locationResult === null && !place && (
        <p className="text-center text-sm text-slate-500">
          📍 正在取得您的位置…
        </p>
      )}

      {weather.isPending && place ? (
        <WeatherSkeleton />
      ) : weather.isError ? (
        <StatusView
          title="天氣資料取得失敗"
          description={
            weather.error instanceof Error
              ? weather.error.message
              : "發生未知錯誤"
          }
          onRetry={() => weather.refetch()}
        />
      ) : weather.data ? (
        <div className="flex flex-col gap-6">
          <CurrentWeather
            data={weather.data.current}
            placeLabel={place ? formatPlaceName(place) : ""}
          />
          <ForecastList
            daily={weather.data.daily}
            timezone={weather.data.timezone}
          />
        </div>
      ) : (
        <StatusView
          icon="🗺️"
          title="尚未選擇地點"
          description={
            locationResult === "unavailable"
              ? "無法取得您的位置（可能被瀏覽器拒絕），請直接在上方搜尋城市或地點。"
              : "請在上方搜尋城市，或允許瀏覽器定位以查看當地天氣。"
          }
        />
      )}
    </main>
  );
}
