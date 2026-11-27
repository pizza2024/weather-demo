import type { DailyForecast } from "@/types/weather";
import { formatDayLabel, getWeatherInfo } from "@/lib/utils/weather";

interface ForecastListProps {
  daily: DailyForecast[];
  timezone: string;
}

/** 未來 7 天預報列表（每日：天氣圖示、最高/最低溫、降水機率） */
export function ForecastList({ daily, timezone }: ForecastListProps) {
  return (
    <section aria-label="天氣預報">
      <h2 className="mb-3 text-lg font-semibold text-slate-800">7 天天氣預報</h2>
      <ul className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200 bg-white/80 shadow-sm">
        {daily.map((day, index) => {
          const info = getWeatherInfo(day.weatherCode, true);
          return (
            <li
              key={day.date}
              className="grid grid-cols-[auto_minmax(0,1fr)_auto_auto] items-center gap-2 px-5 py-3 sm:gap-3"
            >
              <span className="text-sm font-medium whitespace-nowrap text-slate-700">
                {formatDayLabel(day.date, timezone, index)}
              </span>
              <span className="flex min-w-0 items-center gap-2 truncate text-sm text-slate-600">
                <span aria-hidden className="text-xl">
                  {info.icon}
                </span>
                <span className="truncate">{info.label}</span>
              </span>
              <span className="text-right text-xs whitespace-nowrap text-sky-600">
                ☔ {day.precipitationProbabilityMax}%
              </span>
              <span className="text-right text-sm whitespace-nowrap">
                <span className="font-semibold text-slate-800">
                  {Math.round(day.tempMax)}°
                </span>{" "}
                <span className="text-slate-400">
                  {Math.round(day.tempMin)}°
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
