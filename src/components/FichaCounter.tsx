import { Ticket } from 'lucide-react';
import userData from '@/data/user.json';

type FichaCounterVariant = 'outline' | 'solid' | 'bare';

interface FichaCounterProps {
  variant?: FichaCounterVariant;
  className?: string;
}

const variantClasses: Record<FichaCounterVariant, string> = {
  outline:
    'flex items-center gap-1.5 px-3 py-1.5 rounded-full text-label border border-[var(--color-aqpi-gold)]/40 text-[var(--color-aqpi-gold)]',
  solid:
    'flex items-center gap-2 px-3 py-1.5 rounded-full font-bold shadow-sm bg-[var(--color-aqpi-cream)] text-[var(--color-aqpi-navy)] border border-[var(--color-aqpi-sage)]/20',
  bare: 'flex items-center gap-1.5 text-label text-[var(--color-aqpi-gold)]',
};

export function FichaCounter({ variant = 'outline', className = '' }: FichaCounterProps) {
  const { fichasBalance } = userData;
  const label = fichasBalance === 1 ? 'ficha' : 'fichas';

  return (
    <div
      className={`${variantClasses[variant]} ${className}`.trim()}
      aria-label={`${fichasBalance} ${label} ${fichasBalance === 1 ? 'disponível' : 'disponíveis'}`}
    >
      <Ticket size={variant === 'solid' ? 18 : 14} className={variant === 'solid' ? 'text-[var(--color-aqpi-terracotta)]' : undefined} />
      <span>
        {fichasBalance} {label}
      </span>
    </div>
  );
}
