"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchWeather } from "@/lib/api/weather";
import type { GeoPlace } from "@/types/weather";

/**
 * 天氣查詢：以地點經緯度作為 cache key，
 * 5 分鐘內不重複打 API；切換回已查過的城市時直接命中快取。
 * 網路層錯誤重試 1 次，4xx 錯誤（參數問題）不重試。
 */
export function useWeather(place: GeoPlace | null) {
  return useQuery({
    queryKey: ["weather", place?.latitude, place?.longitude],
    queryFn: () => {
      if (!place) throw new Error("尚未選擇地點");
      return fetchWeather(place.latitude, place.longitude);
    },
    enabled: place !== null,
    staleTime: 5 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: (failureCount, error) => {
      if (error instanceof Error && "status" in error && error.status !== null) {
        return false; // HTTP 錯誤是永久性的，不要重試
      }
      return failureCount < 1; // 網路錯誤重試 1 次
    },
  });
}
