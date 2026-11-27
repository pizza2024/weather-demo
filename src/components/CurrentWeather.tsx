import type { CurrentWeather as CurrentWeatherData } from "@/types/weather";
import { getWeatherInfo } from "@/lib/utils/weather";

interface CurrentWeatherProps {
  data: CurrentWeatherData;
  placeLabel: string;
}

interface MetricItem {
  icon: string;
  label: string;
  value: string;
}

/** 目前天氣卡片：主要溫度 + 體感 / 濕度 / 風速 / 降水量四個指標 */
export function CurrentWeather({ data, placeLabel }: CurrentWeatherProps) {
  const info = getWeatherInfo(data.weatherCode, data.isDay);

  const metrics: MetricItem[] = [
    {
      icon: "🌡️",
      label: "體感溫度",
      value: `${Math.round(data.apparentTemperature)}°`,
    },
    { icon: "💧", label: "相對濕度", value: `${data.humidity}%` },
    { icon: "💨", label: "風速", value: `${data.windSpeed} km/h` },
    { icon: "🌂", label: "降水量", value: `${data.precipitation} mm` },
  ];

  return (
    <section
      aria-label="目前天氣"
      className="overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-lg"
    >
      <div className="flex flex-col items-center gap-2 px-6 pt-8">
        <h2 className="text-lg font-medium text-sky-100">{placeLabel}</h2>
        <p className="text-7xl font-light leading-none">
          {Math.round(data.temperature)}
          <span className="align-top text-3xl">°C</span>
        </p>
        <p className="flex items-center gap-2 text-xl">
          <span aria-hidden>{info.icon}</span>
          {info.label}
        </p>
      </div>

      <dl className="mt-6 grid grid-cols-2 divide-slate-100/20 bg-black/10 sm:grid-cols-4 sm:divide-x">
        {metrics.map((metric) => (
          <div
            key={metric.label}
            className="flex flex-col items-center gap-1 px-4 py-4"
          >
            <dt className="flex items-center gap-1 text-xs text-sky-100">
              <span aria-hidden>{metric.icon}</span>
              {metric.label}
            </dt>
            <dd className="text-lg font-semibold">{metric.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
