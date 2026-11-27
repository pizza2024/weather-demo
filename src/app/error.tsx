"use client";

import { useEffect } from "react";

/**
 * 路由段的錯誤邊界（Next.js 16 慣例：props 為 { error, retry }）。
 * 捕捉畫面渲染期間未預期的錯誤，提供返回首頁的復原方式。
 */
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 px-4 text-center">
      <p className="text-4xl" aria-hidden>
        💥
      </p>
      <h1 className="text-xl font-semibold text-slate-800">
        發生未預期的錯誤
      </h1>
      <p className="max-w-md text-sm text-slate-500">
        {error instanceof Error ? error.message : "請稍後再試一次"}
      </p>
      <button
        type="button"
        onClick={retry}
        className="rounded-full bg-sky-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
      >
        重新整理
      </button>
    </main>
  );
}
