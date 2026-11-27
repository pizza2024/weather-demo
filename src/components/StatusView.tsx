interface StatusViewProps {
  icon?: string;
  title: string;
  description?: string;
  /** 提供時會顯示重試按鈕 */
  onRetry?: () => void;
  retryLabel?: string;
}

/** 統一的錯誤 / 提示狀態畫面，所有錯誤情境共用同一個元件 */
export function StatusView({
  icon = "⚠️",
  title,
  description,
  onRetry,
  retryLabel = "重試",
}: StatusViewProps) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-slate-200 bg-white/80 px-6 py-12 text-center shadow-sm">
      <span className="text-4xl" aria-hidden>
        {icon}
      </span>
      <p className="text-lg font-semibold text-slate-800">{title}</p>
      {description && (
        <p className="max-w-sm text-sm text-slate-500">{description}</p>
      )}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 rounded-full bg-sky-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-sky-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2"
        >
          {retryLabel}
        </button>
      )}
    </div>
  );
}
