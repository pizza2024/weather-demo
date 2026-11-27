"use client";

import { useSyncExternalStore, useState } from "react";

const DISMISS_KEY = "install-hint-dismissed";
const STANDALONE_MQL = "(display-mode: standalone)";
const TOUCH_MQL = "(pointer: coarse)";

/**
 * 以「值相等」的字串作為 snapshot（useSyncExternalStore 用 Object.is 比較，
 * 回傳新物件會造成無限重繪），格式：standalone|touch|ios。
 * touch 同時參考 pointer media query 與行動裝置 UA，相容不同瀏覽器的模擬/縮放情境。
 */
function getSnapshot(): string {
  if (typeof window === "undefined") return "0|0|0";
  const ua = navigator.userAgent;
  const touch =
    window.matchMedia(TOUCH_MQL).matches || /Android|iP(hone|ad|od)/.test(ua);
  return [
    window.matchMedia(STANDALONE_MQL).matches,
    touch,
    /iP(hone|ad|od)/.test(ua),
  ]
    .map(Boolean)
    .map(String)
    .join("|");
}

function subscribe(onChange: () => void) {
  const mql = window.matchMedia(STANDALONE_MQL);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

function getInitialDismissed() {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(DISMISS_KEY) === "1";
}

/**
 * 安裝提示列：在手機瀏覽器且尚未以 standalone 模式開啟時，
 * 提示使用者可以把應用安裝到桌面。關閉後不再顯示（localStorage）。
 * 以 useSyncExternalStore 讀取瀏覽器環境，避免 effect 內同步 setState。
 */
export function InstallHint() {
  const [dismissed, setDismissed] = useState(getInitialDismissed);
  const env = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  const [standalone, touch, ios] = env.split("|").map((v) => v === "true");

  if (standalone || dismissed || !touch) {
    return null;
  }

  function dismiss() {
    localStorage.setItem(DISMISS_KEY, "1");
    setDismissed(true);
  }

  return (
    <div className="flex items-center justify-between gap-3 rounded-2xl border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-sky-900 shadow-sm">
      <p>
        📲 可以把天氣預報<strong>安裝到桌面</strong>：
        {ios
          ? "點 Safari 的「分享」按鈕，選擇「加入主畫面」。"
          : "點瀏覽器選單（⋮）→「安裝應用程式」。"}
      </p>
      <button
        type="button"
        onClick={dismiss}
        aria-label="關閉提示"
        className="shrink-0 rounded-full px-2 py-1 text-sky-500 transition hover:bg-sky-100 hover:text-sky-700"
      >
        ✕
      </button>
    </div>
  );
}
