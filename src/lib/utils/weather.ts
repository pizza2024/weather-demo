/** WMO Weather interpretation codes → 繁體中文標籤與圖示（Open-Meteo 使用） */
const WMO_CODES: Record<number, { label: string; icon: string }> = {
  0: { label: "晴朗", icon: "☀️" },
  1: { label: "大致晴朗", icon: "🌤️" },
  2: { label: "局部多雲", icon: "⛅" },
  3: { label: "陰天", icon: "☁️" },
  45: { label: "霧", icon: "🌫️" },
  48: { label: "凍霧", icon: "🌫️" },
  51: { label: "毛毛雨", icon: "🌦️" },
  53: { label: "毛毛雨", icon: "🌦️" },
  55: { label: "濃密毛毛雨", icon: "🌦️" },
  56: { label: "凍毛毛雨", icon: "🌧️" },
  57: { label: "凍毛毛雨", icon: "🌧️" },
  61: { label: "小雨", icon: "🌧️" },
  63: { label: "中雨", icon: "🌧️" },
  65: { label: "大雨", icon: "🌧️" },
  66: { label: "凍雨", icon: "🌧️" },
  67: { label: "凍雨", icon: "🌧️" },
  71: { label: "小雪", icon: "🌨️" },
  73: { label: "中雪", icon: "🌨️" },
  75: { label: "大雪", icon: "❄️" },
  77: { label: "雪粒", icon: "🌨️" },
  80: { label: "局部陣雨", icon: "🌦️" },
  81: { label: "陣雨", icon: "🌧️" },
  82: { label: "強陣雨", icon: "⛈️" },
  85: { label: "局部陣雪", icon: "🌨️" },
  86: { label: "陣雪", icon: "🌨️" },
  95: { label: "雷雨", icon: "⛈️" },
  96: { label: "雷雨伴冰雹", icon: "⛈️" },
  99: { label: "雷雨伴冰雹", icon: "⛈️" },
};

export interface WeatherInfo {
  label: string;
  icon: string;
}

export function getWeatherInfo(code: number, isDay = true): WeatherInfo {
  const info = WMO_CODES[code] ?? { label: "未知天氣", icon: "🌡️" };
  // 晴朗類的天氣在晚上要換成月亮圖示
  if (!isDay && (code === 0 || code === 1)) {
    return { label: info.label, icon: "🌙" };
  }
  return info;
}

/** 將 API 回傳的 ISO 日期格式化為「今天」或「11/24（二）」這類的當地日期 */
export function formatDayLabel(
  isoDate: string,
  timezone: string,
  index: number,
): string {
  if (index === 0) return "今天";
  // Open-Meteo 的 daily.time 是當地日期（無時區資訊），補上 T00:00:00 後以當地時區格式化
  const date = new Date(`${isoDate}T00:00:00`);
  const formatter = new Intl.DateTimeFormat("zh-TW", {
    month: "numeric",
    day: "numeric",
    weekday: "short",
    timeZone: timezone,
  });
  return formatter.format(date);
}

export function formatPlaceName(place: {
  name: string;
  admin1?: string;
  country: string;
}): string {
  return [place.name, place.admin1, place.country]
    .filter(Boolean)
    .join("、");
}
