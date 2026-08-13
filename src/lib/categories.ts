export type Category =
  | 'ficcao'
  | 'nao-ficcao'
  | 'desenvolvimento-pessoal'
  | 'filosofia'
  | 'carreira'
  | 'classicos'
  | 'bom-para-comecar';

export const categoryMap: Record<Category, { label: string; colorClass: string }> = {
  'ficcao': { label: 'Ficção', colorClass: 'bg-[var(--color-aqpi-navy)] text-[var(--color-aqpi-cream)] hover:bg-[var(--color-aqpi-navy)]/90' },
  'nao-ficcao': { label: 'Não-ficção', colorClass: 'bg-[var(--color-aqpi-terracotta)] text-white hover:bg-[var(--color-aqpi-terracotta)]/90' },
  'desenvolvimento-pessoal': { label: 'Desenvolvimento Pessoal', colorClass: 'bg-[var(--color-aqpi-sage)] text-white hover:bg-[var(--color-aqpi-sage)]/90' },
  'filosofia': { label: 'Filosofia & Reflexão', colorClass: 'bg-[var(--color-aqpi-charcoal)] text-white hover:bg-[var(--color-aqpi-charcoal)]/90' },
  'carreira': { label: 'Carreira & Estratégia', colorClass: 'bg-[var(--color-aqpi-gold)] text-[var(--color-aqpi-navy)] hover:bg-[var(--color-aqpi-gold)]/90' },
  'classicos': { label: 'Clássicos', colorClass: 'bg-[var(--color-aqpi-navy)] text-[var(--color-aqpi-cream)] hover:bg-[var(--color-aqpi-navy)]/90' },
  'bom-para-comecar': { label: 'Bom para Começar', colorClass: 'bg-[var(--color-aqpi-sage)] text-white hover:bg-[var(--color-aqpi-sage)]/90' },
};

export const categoryLabel = (category: string) =>
  categoryMap[category as Category]?.label ?? category;
