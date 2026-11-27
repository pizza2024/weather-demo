"use client";

import { useEffect, useRef, useState } from "react";
import { useGeocoding } from "@/hooks/useGeocoding";
import { formatPlaceName } from "@/lib/utils/weather";
import type { GeoPlace } from "@/types/weather";

interface SearchBarProps {
  onSelect: (place: GeoPlace) => void;
}

/**
 * 地點搜尋列：防抖自動完成下拉選單，支援鍵盤操作
 * （↑↓ 移動、Enter 選取、Esc 關閉）。
 */
export function SearchBar({ onSelect }: SearchBarProps) {
  const [input, setInput] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);

  const { data: places, isFetching, isError, refetch, debouncedQuery } =
    useGeocoding(input);

  // 點擊元件外部時關閉下拉選單
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const showDropdown =
    isOpen && input.trim().length > 0 && (places !== undefined || isFetching || isError);

  function handleSelect(place: GeoPlace) {
    onSelect(place);
    setInput("");
    setIsOpen(false);
    setActiveIndex(-1);
  }

  function handleKeyDown(event: React.KeyboardEvent) {
    if (!showDropdown || !places?.length) {
      if (event.key === "Escape") setIsOpen(false);
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((i) => (i + 1) % places.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((i) => (i <= 0 ? places.length - 1 : i - 1));
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      handleSelect(places[activeIndex]);
    } else if (event.key === "Escape") {
      setIsOpen(false);
    }
  }

  return (
    <div ref={containerRef} className="relative w-full">
      <label htmlFor="place-search" className="sr-only">
        搜尋地點
      </label>
      <div className="relative">
        <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
          🔍
        </span>
        <input
          id="place-search"
          type="text"
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            setIsOpen(true);
            setActiveIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder="搜尋城市或地點，例如：台北、Tokyo、倫敦…"
          className="w-full rounded-full border border-slate-300 bg-white py-3 pl-11 pr-4 text-slate-800 shadow-sm transition placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
        />
      </div>

      {showDropdown && (
        <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
          {isFetching && debouncedQuery.length >= 1 && (
            <p className="px-4 py-3 text-sm text-slate-500">搜尋中…</p>
          )}

          {isError && !isFetching && (
            <div className="flex items-center justify-between gap-2 px-4 py-3">
              <p className="text-sm text-red-600">地點搜尋失敗</p>
              <button
                type="button"
                onClick={() => refetch()}
                className="text-sm font-medium text-sky-600 hover:underline"
              >
                重試
              </button>
            </div>
          )}

          {!isFetching &&
            !isError &&
            places?.length === 0 &&
            debouncedQuery.length >= 1 && (
              <p className="px-4 py-3 text-sm text-slate-500">
                找不到「{debouncedQuery}」相關地點
              </p>
            )}

          {!isFetching && places && places.length > 0 && (
            <ul role="listbox" aria-label="搜尋結果">
              {places.map((place, index) => (
                <li key={place.id}>
                  <button
                    type="button"
                    role="option"
                    aria-selected={index === activeIndex}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => handleSelect(place)}
                    className={`flex w-full items-center justify-between px-4 py-3 text-left transition ${
                      index === activeIndex
                        ? "bg-sky-50 text-sky-900"
                        : "text-slate-700"
                    }`}
                  >
                    <span className="font-medium">{formatPlaceName(place)}</span>
                    <span className="text-xs text-slate-400">
                      {place.latitude.toFixed(2)}, {place.longitude.toFixed(2)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
