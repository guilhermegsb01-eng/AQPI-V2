'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

type Category = 'ficcao' | 'nao-ficcao' | 'desenvolvimento-pessoal' | 'filosofia' | 'carreira' | 'classicos' | 'bom-para-comecar';

const categoryMeta: Record<Category, { label: string; accent: string }> = {
  'ficcao':               { label: 'Ficção',                accent: 'var(--color-aqpi-navy)'      },
  'nao-ficcao':           { label: 'Não-ficção',            accent: 'var(--color-aqpi-terracotta)' },
  'desenvolvimento-pessoal': { label: 'Desenv. Pessoal',   accent: 'var(--color-aqpi-sage)'       },
  'filosofia':            { label: 'Filosofia',             accent: 'var(--color-aqpi-charcoal)'   },
  'carreira':             { label: 'Carreira',              accent: 'var(--color-aqpi-gold)'       },
  'classicos':            { label: 'Clássicos',             accent: 'var(--color-aqpi-navy)'       },
  'bom-para-comecar':     { label: 'Bom p/ Começar',        accent: 'var(--color-aqpi-sage)'       },
};

interface Book {
  id: string;
  slug: string;
  title: string;
  author: string;
  category: Category | string;
  coverUrl: string;
  status: 'disponivel' | 'reservado' | 'trocado';
}

export function BookCard({ book }: { book: Book }) {
  const meta = categoryMeta[book.category as Category] ?? { label: book.category, accent: 'var(--color-aqpi-navy)' };
  const unavailable = book.status !== 'disponivel';

  return (
    <Link href={`/acervo/${book.slug}`} className="group block" aria-label={`Ver livro: ${book.title}`}>
      <article 
        className="flex flex-col h-full bg-white/60 backdrop-blur-md rounded-[16px] p-3 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 group/card"
        style={{ 
          boxShadow: '0 4px 12px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.02)',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 20px 40px rgba(29,61,92,0.12), 0 8px 16px rgba(29,61,92,0.06)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.05), 0 1px 3px rgba(0,0,0,0.02)';
        }}
      >
        {/* Cover with hover overlay */}
        <div
          className="relative overflow-hidden rounded-[12px] flex-shrink-0"
          style={{ aspectRatio: '3/4' }}
        >
          <Image
            src={book.coverUrl}
            alt={`Capa de ${book.title}`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw"
            loading="lazy"
          />

          {/* Hover overlay — "Ver livro" CTA */}
          <div
            className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/card:opacity-100 transition-opacity duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
            style={{ background: 'rgba(29,61,92,0.88)' }}
          >
            <span
              className="font-bold text-sm px-6 py-2.5 rounded-full"
              style={{
                color: 'var(--color-aqpi-cream)',
                border: '1.5px solid rgba(245,243,239,0.3)',
                letterSpacing: '0.02em',
                background: 'rgba(255,255,255,0.1)'
              }}
            >
              {unavailable ? (book.status === 'reservado' ? 'Reservado' : 'Trocado') : 'Ver livro'}
            </span>
          </div>

          {unavailable && (
            <div className="absolute inset-0" style={{ background: 'rgba(245,243,239,0.55)' }} />
          )}
        </div>

        {/* Metadata */}
        <div className="pt-4 px-1 flex flex-col gap-1.5 flex-1">
          <span
            className="text-label"
            style={{ color: meta.accent }}
          >
            {meta.label}
          </span>
          <h3
            className="text-heading-md line-clamp-2 leading-tight"
            style={{
              color: 'var(--color-aqpi-navy)',
            }}
          >
            {book.title}
          </h3>
          <p
            className="text-caption line-clamp-1 mt-auto pt-1"
            style={{ color: 'var(--color-aqpi-charcoal)', opacity: 0.6 }}
          >
            {book.author}
          </p>
        </div>
      </article>
    </Link>
  );
}
