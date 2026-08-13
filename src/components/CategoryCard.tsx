'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

type CategoryKey = 'ficcao' | 'nao-ficcao' | 'desenvolvimento-pessoal' | 'filosofia' | 'carreira' | 'classicos' | 'bom-para-comecar';

const categoryData: Record<CategoryKey, {
  label: string;
  description: string;
  accent: string;
  icon: React.ReactNode;
}> = {
  'ficcao': {
    label: 'Ficção',
    description: 'Universos que só existem nas páginas.',
    accent: 'var(--color-aqpi-navy)',
    icon: (
      <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
      </svg>
    ),
  },
  'nao-ficcao': {
    label: 'Não-ficção',
    description: 'O mundo real em perspectiva.',
    accent: 'var(--color-aqpi-terracotta)',
    icon: (
      <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.9 1.3 1.5 1.5 2.5" />
        <path d="M9 18h6" />
        <path d="M10 22h4" />
      </svg>
    ),
  },
  'desenvolvimento-pessoal': {
    label: 'Desenvolvimento Pessoal',
    description: 'Hábitos e mentalidade que transformam.',
    accent: 'var(--color-aqpi-sage)',
    icon: (
      <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
        <path d="m12 15-3-3a22 22 0 0 1 3.82-13 1.5 1.5 0 0 0-2.18 2.06c1.2 2.05 1.63 4.54.54 6.7" />
        <path d="m15 12 3 3c-2.16 1.09-4.65.66-6.7-.54a1.5 1.5 0 0 0-2.06 2.18A22 22 0 0 1 22 12l-3-3" />
        <path d="M10.16 13.84c-1.12-1.12-1.1-2.95.04-4.1s2.98-1.16 4.1-.04" />
      </svg>
    ),
  },
  'filosofia': {
    label: 'Filosofia & Reflexão',
    description: 'Perguntas que não têm resposta fácil.',
    accent: '#6B7B6B',
    icon: (
      <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
      </svg>
    ),
  },
  'carreira': {
    label: 'Carreira & Estratégia',
    description: 'Decisões melhores, resultados melhores.',
    accent: 'var(--color-aqpi-gold)',
    icon: (
      <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  'classicos': {
    label: 'Clássicos',
    description: 'Obras que sobrevivem ao tempo.',
    accent: 'var(--color-aqpi-navy)',
    icon: (
      <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M4 11a9 9 0 0 1 9 9" />
        <path d="M9 11a4 4 0 0 1 4 4" />
        <path d="M20 11a9 9 0 0 0-9 9" />
        <path d="M15 11a4 4 0 0 0-4 4" />
        <path d="M12 2v6" />
      </svg>
    ),
  },
  'bom-para-comecar': {
    label: 'Bom para Começar',
    description: 'Entradas gentis no mundo da leitura.',
    accent: 'var(--color-aqpi-sage)',
    icon: (
      <svg width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
};

interface CategoryCardProps {
  categoryKey: CategoryKey;
  bookCount?: number;
}

export function CategoryCard({ categoryKey, bookCount = 0 }: CategoryCardProps) {
  const data = categoryData[categoryKey];
  if (!data) return null;

  return (
    <Link href={`/acervo?categoria=${categoryKey}`} aria-label={`Ver livros de ${data.label}`}>
      <motion.div
        className="group relative flex flex-col gap-3 p-6 rounded-[16px] cursor-pointer h-full"
        style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
        }}
        whileHover={{
          borderColor: 'transparent',
          boxShadow: `0 0 0 1px ${data.accent}22, 0 8px 24px rgba(29,61,92,0.08)`,
        }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
      >
        {/* Background tint on hover via overlay */}
        <motion.div
          className="absolute inset-0 rounded-[16px] pointer-events-none"
          style={{ background: data.accent }}
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 0.08 }}
          transition={{ duration: 0.2 }}
          aria-hidden="true"
        />

        {/* Icon */}
        <motion.div
          className="w-12 h-12 relative mb-2"
          whileHover={{ scale: 1.10 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          aria-hidden="true"
        >
          {/* We will replace this span with actual generated line-art later */}
          <span className="text-4xl leading-none absolute inset-0 flex items-center" style={{ color: data.accent }}>
            {data.icon}
          </span>
        </motion.div>

        {/* Label */}
        <h3
          className="text-heading-md leading-tight"
          style={{ color: 'var(--foreground)' }}
        >
          {data.label}
        </h3>

        {/* Description */}
        <p className="text-caption flex-grow" style={{ color: 'var(--muted-foreground)' }}>
          {data.description}
        </p>

        {/* Book count */}
        {bookCount > 0 && (
          <span className="text-label" style={{ color: data.accent }}>
            {bookCount} {bookCount === 1 ? 'livro' : 'livros'}
          </span>
        )}
      </motion.div>
    </Link>
  );
}

export { categoryData };
export type { CategoryKey };
