function SkeletonBlock({ className }: { className: string }) {
  return <div className={`animate-pulse rounded-xl bg-slate-200/80 ${className}`} />;
}

/** 天氣載入中的骨架屏，版面與實際內容一致避免載入後跳動 */
export function WeatherSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-label="載入中" role="status">
      <SkeletonBlock className="h-56 w-full" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <SkeletonBlock className="h-28" />
        <SkeletonBlock className="h-28" />
        <SkeletonBlock className="h-28" />
        <SkeletonBlock className="h-28" />
      </div>
      <SkeletonBlock className="h-40 w-full" />
    </div>
  );
}
