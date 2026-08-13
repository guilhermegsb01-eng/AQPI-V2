export function SkeletonBookCard() {
  return (
    <div className="flex flex-col gap-4 animate-pulse">
      {/* Cover placeholder */}
      <div
        className="skeleton rounded-[12px]"
        style={{ aspectRatio: '3/4', width: '100%' }}
        aria-hidden="true"
      />
      {/* Category label */}
      <div className="skeleton h-3 w-16 rounded-full" aria-hidden="true" />
      {/* Title */}
      <div className="flex flex-col gap-2" aria-hidden="true">
        <div className="skeleton h-4 w-full rounded" />
        <div className="skeleton h-4 w-4/5 rounded" />
      </div>
      {/* Author */}
      <div className="skeleton h-3 w-1/2 rounded" aria-hidden="true" />
    </div>
  );
}

export function SkeletonBookGrid({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8" aria-busy="true" aria-label="Carregando livros…">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonBookCard key={i} />
      ))}
    </div>
  );
}
