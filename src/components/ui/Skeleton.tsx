interface SkeletonProps {
  className?: string;
}

function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      className={`animate-pulse bg-slate-200/70 ${className}`}
      style={{ borderRadius: "var(--radius, 0.5rem)" }}
    />
  );
}

export function HeroSkeleton() {
  return (
    <section className="section-padding min-h-[90vh] flex items-center">
      <div className="max-w-7xl mx-auto w-full grid lg:grid-cols-5 gap-16 items-center">
        <div className="lg:col-span-3 space-y-8">
          <Skeleton className="h-5 w-36" />
          <Skeleton className="h-14 w-full max-w-lg" />
          <Skeleton className="h-14 w-3/4" />
          <Skeleton className="h-6 w-full max-w-md" />
          <div className="flex gap-4">
            <Skeleton className="h-14 w-48" />
            <Skeleton className="h-14 w-48" />
          </div>
        </div>
        <div className="lg:col-span-2">
          <Skeleton className="aspect-square w-full" />
        </div>
      </div>
    </section>
  );
}

export function ServicesSkeleton() {
  return (
    <section className="section-padding">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <Skeleton className="h-10 w-64 mx-auto" />
          <Skeleton className="h-5 w-96 mx-auto" />
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="p-8 space-y-4">
              <Skeleton className="h-12 w-12" />
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PageSkeleton() {
  return (
    <main>
      <HeroSkeleton />
      <ServicesSkeleton />
    </main>
  );
}
