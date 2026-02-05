export function PackageCardSkeleton() {
  return (
    <div className="bg-card-bg border border-card-border rounded-2xl p-6 space-y-6 animate-pulse">
      {/* Header Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-3 bg-bg-tertiary rounded-xl h-12 w-12" />
          <div className="space-y-2">
            <div className="h-8 bg-bg-tertiary rounded-lg w-48" />
            <div className="h-4 bg-bg-tertiary rounded-lg w-32" />
          </div>
        </div>
        <div className="h-10 bg-bg-tertiary rounded-full w-24" />
      </div>

      {/* Description Skeleton */}
      <div className="space-y-2">
        <div className="h-4 bg-bg-tertiary rounded-lg w-full" />
        <div className="h-4 bg-bg-tertiary rounded-lg w-3/4" />
      </div>

      {/* Metadata Skeleton */}
      <div className="flex gap-4">
        <div className="h-6 bg-bg-tertiary rounded-lg w-24" />
        <div className="h-6 bg-bg-tertiary rounded-lg w-32" />
      </div>

      {/* Links Skeleton */}
      <div className="flex gap-3 pt-4 border-t border-border">
        <div className="h-10 bg-bg-tertiary rounded-lg w-20" />
        <div className="h-10 bg-bg-tertiary rounded-lg w-24" />
      </div>
    </div>
  );
}

export function InstallCommandSkeleton() {
  return (
    <div className="bg-card-bg border border-card-border rounded-2xl p-6 animate-pulse">
      <div className="h-6 bg-bg-tertiary rounded-lg w-40 mb-4" />
      <div className="flex gap-2 mb-4">
        <div className="h-10 bg-bg-tertiary rounded-lg w-16" />
        <div className="h-10 bg-bg-tertiary rounded-lg w-16" />
        <div className="h-10 bg-bg-tertiary rounded-lg w-16" />
      </div>
      <div className="h-14 bg-bg-tertiary rounded-xl" />
    </div>
  );
}

export function VersionHistorySkeleton() {
  return (
    <div className="bg-card-bg border border-card-border rounded-2xl p-6 animate-pulse">
      <div className="h-6 bg-bg-tertiary rounded-lg w-32 mb-4" />
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 bg-bg-tertiary rounded-lg" />
        ))}
      </div>
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="bg-card-bg border border-card-border rounded-2xl p-6 animate-pulse">
      <div className="h-6 bg-bg-tertiary rounded-lg w-40 mb-6" />
      <div className="h-64 bg-bg-tertiary rounded-xl" />
    </div>
  );
}
