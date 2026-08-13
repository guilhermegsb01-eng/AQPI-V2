'use client';

import Link from 'next/link';
import { Clock } from 'lucide-react';
import { motion } from 'framer-motion';

type Category = 'ficcao' | 'nao-ficcao' | 'desenvolvimento-pessoal' | 'filosofia' | 'carreira' | 'classicos' | 'bom-para-comecar';

const categoryAccent: Record<string, string> = {
  'ficcao':                  'var(--color-aqpi-navy)',
  'nao-ficcao':              'var(--color-aqpi-terracotta)',
  'desenvolvimento-pessoal': 'var(--color-aqpi-sage)',
  'filosofia':               'var(--color-aqpi-charcoal)',
  'carreira':                'var(--color-aqpi-gold)',
  'classicos':               'var(--color-aqpi-navy)',
  'bom-para-comecar':        'var(--color-aqpi-sage)',
};

const categoryLabel: Record<string, string> = {
  'ficcao':                  'Ficção',
  'nao-ficcao':              'Não-ficção',
  'desenvolvimento-pessoal': 'Desenvolvimento Pessoal',
  'filosofia':               'Filosofia & Reflexão',
  'carreira':                'Carreira & Estratégia',
  'classicos':               'Clássicos',
  'bom-para-comecar':        'Bom para Começar',
};

export function ReviewCard({ review, featured = false }: { review: any; featured?: boolean }) {
  const accent = categoryAccent[review.category] ?? 'var(--color-aqpi-navy)';
  const label  = categoryLabel[review.category]  ?? review.category;

  const formattedDate = new Date(review.publishedAt).toLocaleDateString('pt-BR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

  return (
    <Link
      href={`/resenhas/${review.slug}`}
      className="group block h-full"
      aria-label={`Ler resenha: ${review.title}`}
    >
      <motion.article
        className="h-full flex flex-col overflow-hidden rounded-[16px] bg-white/60 backdrop-blur-sm"
        style={{
          border: '1px solid rgba(29,61,92,0.08)',
          '--card-accent': accent,
        } as React.CSSProperties}
        whileHover={{ y: -4, boxShadow: '0 12px 32px rgba(29,61,92,0.08)' }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      >
        {/* Category color stripe */}
        <div
          className="h-1.5 w-full flex-shrink-0"
          style={{ background: accent }}
          aria-hidden="true"
        />

        {/* Content */}
        <div className={`flex flex-col flex-grow p-6 md:p-8 ${featured ? 'gap-6' : 'gap-4'}`}>
          {/* Category label */}
          <span className="text-label" style={{ color: accent }}>
            {label}
          </span>

          {/* Title */}
          <h3
            className={`font-bold leading-tight transition-colors duration-300 group-hover:text-[var(--card-accent)] ${featured ? 'text-display-lg line-clamp-3' : 'text-heading-md line-clamp-2'}`}
            style={{ color: 'var(--color-aqpi-navy)' }}
          >
            {review.title}
          </h3>

          {/* Lead */}
          <p
            className={`flex-grow text-[var(--color-aqpi-charcoal)] opacity-80 ${featured ? 'text-body-lg line-clamp-3' : 'text-body-md line-clamp-2'}`}
          >
            {review.lead}
          </p>

          <div
            className="flex items-center gap-2 pt-6 text-caption flex-wrap"
            style={{
              borderTop: '1px solid rgba(29,61,92,0.06)',
              color: 'var(--color-aqpi-charcoal)',
            }}
          >
            {/* Avatar placeholder */}
            <div
              className="w-9 h-9 rounded-full flex-shrink-0 flex items-center justify-center font-bold text-sm"
              style={{ background: accent, color: 'var(--color-aqpi-cream)' }}
              aria-hidden="true"
            >
              {review.authorName[0]}
            </div>
            <span className="font-medium" style={{ color: 'var(--foreground)' }}>
              {review.authorName}
            </span>
            <span aria-hidden="true">·</span>
            <span>{formattedDate}</span>
            <span aria-hidden="true">·</span>
            <span className="flex items-center gap-1">
              <Clock size={11} aria-hidden="true" />
              {review.readingTimeMinutes} min
            </span>
          </div>
        </div>
      </motion.article>
    </Link>
  );
}
