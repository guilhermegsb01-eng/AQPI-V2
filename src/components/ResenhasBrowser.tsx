'use client';

import { useMemo, useState } from 'react';
import { ReviewCard } from '@/components/ReviewCard';
import { EmptyState } from '@/components/EmptyState';
import { categoryLabel } from '@/lib/categories';
import type { Review } from '@/lib/types';

const ALL = 'todas';

export function ResenhasBrowser({ reviews }: { reviews: Review[] }) {
  const [active, setActive] = useState<string>(ALL);

  const tabs = useMemo(() => {
    const present = Array.from(new Set(reviews.map((r) => r.category)));
    return [
      { value: ALL, label: 'Todas' },
      ...present.map((value) => ({ value, label: categoryLabel(value) })),
    ];
  }, [reviews]);

  const visible = active === ALL ? reviews : reviews.filter((r) => r.category === active);

  return (
    <>
      <div
        className="flex flex-wrap gap-4 mb-16 justify-center border-b border-[var(--color-aqpi-sage)]/20 pb-8"
        role="tablist"
        aria-label="Filtrar resenhas por categoria"
      >
        {tabs.map((tab) => {
          const selected = active === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(tab.value)}
              className={`px-8 py-3 rounded-full font-bold text-sm transition-colors shadow-sm ${
                selected
                  ? 'bg-[var(--color-aqpi-terracotta)] text-white border border-transparent'
                  : 'bg-card text-foreground border border-border hover:border-[var(--color-aqpi-terracotta)] hover:text-[var(--color-aqpi-terracotta)]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {visible.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {visible.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="Ainda não escrevemos sobre isso"
          description="Nenhuma resenha nessa categoria por enquanto. Dê uma olhada nas outras — ou seja você a escrever a primeira."
          actionLabel="Ver o acervo"
          actionHref="/acervo"
        />
      )}
    </>
  );
}
