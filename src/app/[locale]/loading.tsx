function Skeleton({ className }: { className?: string }) {
  return <div className={`animate-pulse bg-primary-200/50 rounded ${className ?? ''}`} />
}

export default function Loading() {
  return (
    <div className="min-h-screen bg-surface">
      {/* Hero skeleton */}
      <div className="relative h-[80vh] max-h-[750px] w-full bg-primary-900/20">
        <Skeleton className="absolute inset-0 rounded-none" />
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-4">
          <Skeleton className="h-12 w-3/4 max-w-xl md:h-16" />
          <Skeleton className="h-8 w-1/2 max-w-sm" />
        </div>
      </div>
      
      {/* Content skeleton */}
      <div className="mx-auto max-w-6xl px-4 py-12">
        <div className="flex flex-col gap-8">
          <Skeleton className="mx-auto h-10 w-48" />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex flex-col gap-3">
                <Skeleton className="aspect-video w-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <span className="sr-only">Loading...</span>
    </div>
  )
}
