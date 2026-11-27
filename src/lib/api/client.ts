export class ApiRequestError extends Error {
  /** HTTP 狀態碼；網路層錯誤（fetch 直接失敗）為 null */
  readonly status: number | null;

  constructor(message: string, status: number | null = null) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
  }
}

/**
 * 統一的 fetch 封裝：把網路錯誤、HTTP 錯誤、JSON 解析錯誤
 * 都轉換成 ApiRequestError，讓上層（TanStack Query / UI）只需要處理一種錯誤型別。
 */
export async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(url, init);
  } catch {
    throw new ApiRequestError("網路連線失敗，請檢查網路後重試");
  }

  if (!response.ok) {
    throw new ApiRequestError(`伺服器回應錯誤（HTTP ${response.status}）`, response.status);
  }

  try {
    return (await response.json()) as T;
  } catch {
    throw new ApiRequestError("伺服器回應的資料格式不正確");
  }
}
