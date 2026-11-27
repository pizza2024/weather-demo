/** Open-Meteo API 的基礎 URL，可用環境變數覆寫（方便測試或未來換 endpoint） */
export const WEATHER_API_BASE_URL =
  process.env.NEXT_PUBLIC_WEATHER_API_BASE_URL ?? "https://api.open-meteo.com/v1";

export const GEOCODING_API_BASE_URL =
  process.env.NEXT_PUBLIC_GEOCODING_API_BASE_URL ??
  "https://geocoding-api.open-meteo.com/v1";

/** 免費的反向地理編碼服務（無需 API Key），只在此 demo 用於定位後顯示地名 */
export const REVERSE_GEOCODE_BASE_URL =
  "https://api.bigdatacloud.net/data/reverse-geocode-client";
