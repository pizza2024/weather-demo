"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

/**
 * TanStack Query 全域設定：
 * - staleTime 避免短時間內重複打 API
 * - refetchOnWindowFocus 關閉，配合手動 refetch 按鈕，錯誤情境更明確
 * - retry: false，各 query 依錯誤型別自行決定重試策略（見 hooks/useWeather）
 */
export function Providers({ children }: { children: ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000,
            refetchOnWindowFocus: false,
            retry: false,
          },
        },
      }),
  );

  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
}
