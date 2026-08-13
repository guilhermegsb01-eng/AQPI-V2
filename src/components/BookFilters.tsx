import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';

export function BookFilters() {
  return (
    <div className="bg-white p-6 rounded-xl border border-[var(--color-aqpi-sage)]/20 shadow-sm space-y-8 sticky top-28">
      <div className="space-y-3">
        <Label className="font-bold text-[var(--color-aqpi-navy)] text-base">Buscar</Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-aqpi-sage)]" size={18} />
          <Input placeholder="Título ou autor..." className="pl-10 bg-[var(--color-aqpi-cream)] border-transparent focus-visible:ring-[var(--color-aqpi-sage)]" />
        </div>
      </div>
      
      <div className="space-y-3">
        <Label className="font-bold text-[var(--color-aqpi-navy)] text-base">Categoria</Label>
        <div className="flex flex-col gap-2">
          {['Ficção', 'Não-ficção', 'Desenvolvimento Pessoal', 'Filosofia', 'Carreira', 'Clássicos', 'Bom para Começar'].map(cat => (
            <label key={cat} className="flex items-center gap-3 text-sm text-[var(--color-aqpi-charcoal)] hover:text-[var(--color-aqpi-navy)] cursor-pointer">
              <input type="checkbox" className="rounded border-[var(--color-aqpi-sage)] w-4 h-4 text-[var(--color-aqpi-terracotta)] focus:ring-[var(--color-aqpi-terracotta)]" />
              {cat}
            </label>
          ))}
        </div>
      </div>

      <Button className="w-full bg-[var(--color-aqpi-navy)] text-white hover:bg-[var(--color-aqpi-navy)]/90 font-bold tracking-wide">
        Aplicar Filtros
      </Button>
    </div>
  );
}
