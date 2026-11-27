import type { CurrentWeather, DailyForecast, WeatherData } from "@/types/weather";
import { requestJson } from "./client";
import { WEATHER_API_BASE_URL } from "./config";

interface ForecastResponse {
  timezone?: string;
  current?: {
    temperature_2m?: number;
    apparent_temperature?: number;
    relative_humidity_2m?: number;
    is_day?: number;
    precipitation?: number;
    weather_code?: number;
    wind_speed_10m?: number;
  };
  daily?: {
    time?: string[];
    weather_code?: number[];
    temperature_2m_max?: number[];
    temperature_2m_min?: number[];
    precipitation_probability_max?: number[];
  };
}

/** 同時取回「目前天氣」與「7 天預報」，合併為單一 WeatherData */
export async function fetchWeather(
  latitude: number,
  longitude: number,
): Promise<WeatherData> {
  const url = new URL(`${WEATHER_API_BASE_URL}/forecast`);
  url.searchParams.set("latitude", String(latitude));
  url.searchParams.set("longitude", String(longitude));
  url.searchParams.set(
    "current",
    "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
  );
  url.searchParams.set(
    "daily",
    "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
  );
  url.searchParams.set("timezone", "auto");
  url.searchParams.set("forecast_days", "7");

  const data = await requestJson<ForecastResponse>(url.toString());

  const current = data.current;
  if (
    !current ||
    current.temperature_2m == null ||
    current.weather_code == null
  ) {
    throw new Error("天氣資料不完整");
  }

  const daily: DailyForecast[] = (data.daily?.time ?? []).map(
    (date, index): DailyForecast => ({
      date,
      weatherCode: data.daily?.weather_code?.[index] ?? 0,
      tempMax: data.daily?.temperature_2m_max?.[index] ?? 0,
      tempMin: data.daily?.temperature_2m_min?.[index] ?? 0,
      precipitationProbabilityMax:
        data.daily?.precipitation_probability_max?.[index] ?? 0,
    }),
  );

  const currentWeather: CurrentWeather = {
    temperature: current.temperature_2m,
    apparentTemperature: current.apparent_temperature ?? current.temperature_2m,
    humidity: current.relative_humidity_2m ?? 0,
    isDay: (current.is_day ?? 1) === 1,
    precipitation: current.precipitation ?? 0,
    weatherCode: current.weather_code,
    windSpeed: current.wind_speed_10m ?? 0,
  };

  return {
    current: currentWeather,
    daily,
    timezone: data.timezone ?? "UTC",
  };
}
