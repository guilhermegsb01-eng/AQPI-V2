import { Ticket } from 'lucide-react';
import userData from '@/data/user.json';

export function FichaCounter() {
  const { fichasBalance } = userData;

  return (
    <div className="flex items-center gap-2 bg-[var(--color-aqpi-cream)] text-[var(--color-aqpi-navy)] px-3 py-1.5 rounded-full font-bold shadow-sm border border-[var(--color-aqpi-sage)]/20">
      <Ticket size={18} className="text-[var(--color-aqpi-terracotta)]" />
      <span>{fichasBalance} {fichasBalance === 1 ? 'ficha' : 'fichas'}</span>
    </div>
  );
}
