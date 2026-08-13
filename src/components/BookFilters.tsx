'use client';

import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, X } from 'lucide-react';

export const CATEGORIES = [
  { value: 'ficcao', label: 'Ficção' },
  { value: 'nao-ficcao', label: 'Não-ficção' },
  { value: 'desenvolvimento-pessoal', label: 'Desenvolvimento Pessoal' },
  { value: 'filosofia', label: 'Filosofia & Reflexão' },
  { value: 'carreira', label: 'Carreira & Estratégia' },
  { value: 'classicos', label: 'Clássicos' },
  { value: 'bom-para-comecar', label: 'Bom para Começar' },
] as const;

export interface BookFiltersValue {
  query: string;
  categories: string[];
  onlyAvailable: boolean;
}

interface BookFiltersProps {
  value: BookFiltersValue;
  onChange: (value: BookFiltersValue) => void;
}

export function BookFilters({ value, onChange }: BookFiltersProps) {
  const toggleCategory = (category: string) => {
    const categories = value.categories.includes(category)
      ? value.categories.filter((c) => c !== category)
      : [...value.categories, category];
    onChange({ ...value, categories });
  };

  const hasFilters =
    value.query.trim() !== '' || value.categories.length > 0 || value.onlyAvailable;

  return (
    <div className="bg-white dark:bg-[var(--color-aqpi-navy-dark)] p-6 rounded-xl border border-[var(--color-aqpi-sage)]/20 shadow-sm space-y-8 sticky top-28">
      <div className="space-y-3">
        <Label htmlFor="book-search" className="font-bold text-[var(--color-aqpi-navy)] dark:text-[var(--color-aqpi-cream)] text-base">
          Buscar
        </Label>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-aqpi-sage)]" size={18} />
          <Input
            id="book-search"
            type="search"
            value={value.query}
            onChange={(e) => onChange({ ...value, query: e.target.value })}
            placeholder="Título ou autor..."
            className="pl-10 bg-[var(--color-aqpi-cream)] border-transparent focus-visible:ring-[var(--color-aqpi-sage)]"
          />
        </div>
      </div>

      <fieldset className="space-y-3">
        <legend className="font-bold text-[var(--color-aqpi-navy)] dark:text-[var(--color-aqpi-cream)] text-base mb-3">
          Categoria
        </legend>
        <div className="flex flex-col gap-2">
          {CATEGORIES.map((cat) => (
            <label
              key={cat.value}
              className="flex items-center gap-3 text-sm text-[var(--color-aqpi-charcoal)] dark:text-[var(--color-aqpi-cream)]/80 hover:text-[var(--color-aqpi-navy)] dark:hover:text-[var(--color-aqpi-cream)] cursor-pointer"
            >
              <input
                type="checkbox"
                checked={value.categories.includes(cat.value)}
                onChange={() => toggleCategory(cat.value)}
                className="rounded border-[var(--color-aqpi-sage)] w-4 h-4 text-[var(--color-aqpi-terracotta)] focus:ring-[var(--color-aqpi-terracotta)]"
              />
              {cat.label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="space-y-3">
        <label className="flex items-center gap-3 text-sm font-medium text-[var(--color-aqpi-charcoal)] dark:text-[var(--color-aqpi-cream)]/80 cursor-pointer">
          <input
            type="checkbox"
            checked={value.onlyAvailable}
            onChange={(e) => onChange({ ...value, onlyAvailable: e.target.checked })}
            className="rounded border-[var(--color-aqpi-sage)] w-4 h-4 text-[var(--color-aqpi-terracotta)] focus:ring-[var(--color-aqpi-terracotta)]"
          />
          Só livros disponíveis
        </label>
      </div>

      <Button
        type="button"
        onClick={() => onChange({ query: '', categories: [], onlyAvailable: false })}
        disabled={!hasFilters}
        className="w-full bg-[var(--color-aqpi-navy)] text-white hover:bg-[var(--color-aqpi-navy)]/90 font-bold tracking-wide disabled:opacity-40"
      >
        <X size={16} /> Limpar filtros
      </Button>
    </div>
  );
}
