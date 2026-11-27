export interface GeoPlace {
  id: number;
  name: string;
  country: string;
  admin1?: string;
  latitude: number;
  longitude: number;
}

export interface CurrentWeather {
  temperature: number;
  apparentTemperature: number;
  humidity: number;
  isDay: boolean;
  precipitation: number;
  weatherCode: number;
  windSpeed: number;
}

export interface DailyForecast {
  /** ISO 日期，例如 "2026-11-24" */
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
  precipitationProbabilityMax: number;
}

export interface WeatherData {
  current: CurrentWeather;
  daily: DailyForecast[];
  /** IANA 時區名稱，例如 "Asia/Taipei" */
  timezone: string;
}
