"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { searchPlaces } from "@/lib/api/geocoding";
import { useDebouncedValue } from "./useDebouncedValue";

/**
 * 地點搜尋：內部對輸入做 300ms 防抖，
 * 輸入至少 1 個字才發 request，連續打字時保留上一筆結果避免畫面閃爍。
 */
export function useGeocoding(query: string) {
  const debouncedQuery = useDebouncedValue(query.trim(), 300);

  const result = useQuery({
    queryKey: ["geocoding", debouncedQuery],
    queryFn: () => searchPlaces(debouncedQuery),
    enabled: debouncedQuery.length >= 1,
    staleTime: 60 * 1000,
    retry: 1,
    placeholderData: keepPreviousData,
  });

  return { ...result, debouncedQuery };
}
