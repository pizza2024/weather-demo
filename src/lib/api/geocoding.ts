import type { GeoPlace } from "@/types/weather";
import { requestJson } from "./client";
import { GEOCODING_API_BASE_URL, REVERSE_GEOCODE_BASE_URL } from "./config";

interface GeocodingResponse {
  results?: Array<{
    id: number;
    name: string;
    country?: string;
    admin1?: string;
    latitude: number;
    longitude: number;
  }>;
}

/** 依關鍵字搜尋地點（Open-Meteo Geocoding API，免費無需 Key） */
export async function searchPlaces(query: string): Promise<GeoPlace[]> {
  // 注意：base URL 已含 /v1 路徑，這裡用字串拼接而非 new URL("/search", base)，
  // 因為帶前導斜線的相對路徑會把 base 的最後一段覆蓋掉
  const url = new URL(`${GEOCODING_API_BASE_URL}/search`);
  url.searchParams.set("name", query);
  url.searchParams.set("count", "8");
  url.searchParams.set("language", "zh");
  url.searchParams.set("format", "json");

  const data = await requestJson<GeocodingResponse>(url.toString());
  return (data.results ?? []).map((r) => ({
    id: r.id,
    name: r.name,
    country: r.country ?? "",
    admin1: r.admin1,
    latitude: r.latitude,
    longitude: r.longitude,
  }));
}

interface ReverseGeocodeResponse {
  city?: string;
  locality?: string;
  principalSubdivision?: string;
  countryName?: string;
}

/** 將經緯度轉為地名；失敗時回傳 null，由呼叫方決定如何呈現 */
export async function reverseGeocode(
  latitude: number,
  longitude: number,
): Promise<Pick<GeoPlace, "name" | "country"> | null> {
  try {
    const url = new URL(REVERSE_GEOCODE_BASE_URL);
    url.searchParams.set("latitude", String(latitude));
    url.searchParams.set("longitude", String(longitude));
    url.searchParams.set("localityLanguage", "zh");

    const data = await requestJson<ReverseGeocodeResponse>(url.toString());
    const name = data.city || data.locality;
    if (!name) return null;
    return { name, country: data.countryName ?? "" };
  } catch {
    return null;
  }
}
