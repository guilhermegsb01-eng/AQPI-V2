'use client';

import { useMemo, useState } from 'react';
import { BookGrid } from '@/components/BookGrid';
import { BookFilters, type BookFiltersValue } from '@/components/BookFilters';
import { EmptyState } from '@/components/EmptyState';
import type { Book } from '@/lib/types';

type SortKey = 'recentes' | 'alfabetica' | 'fichas';

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'recentes', label: 'Mais recentes' },
  { value: 'alfabetica', label: 'Ordem alfabética' },
  { value: 'fichas', label: 'Menos fichas' },
];

const normalize = (text: string) =>
  text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

export function AcervoBrowser({ books }: { books: Book[] }) {
  const [filters, setFilters] = useState<BookFiltersValue>({
    query: '',
    categories: [],
    onlyAvailable: false,
  });
  const [sort, setSort] = useState<SortKey>('recentes');

  const visibleBooks = useMemo(() => {
    const query = normalize(filters.query.trim());

    const filtered = books.filter((book) => {
      if (filters.onlyAvailable && book.status !== 'disponivel') return false;
      if (filters.categories.length > 0 && !filters.categories.includes(book.category)) return false;
      if (query === '') return true;
      return (
        normalize(book.title).includes(query) || normalize(book.author).includes(query)
      );
    });

    return [...filtered].sort((a, b) => {
      if (sort === 'alfabetica') return a.title.localeCompare(b.title, 'pt-BR');
      if (sort === 'fichas') return a.fichasRequired - b.fichasRequired;
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });
  }, [books, filters, sort]);

  const count = visibleBooks.length;

  return (
    <div className="flex flex-col lg:flex-row gap-10">
      <aside className="w-full lg:w-80 flex-shrink-0">
        <BookFilters value={filters} onChange={setFilters} />
      </aside>

      <div className="flex-1">
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-foreground">
          <span className="font-bold text-lg" aria-live="polite">
            {count === 1 ? '1 livro encontrado' : `${count} livros encontrados`}
          </span>

          <label className="flex items-center gap-2 text-sm">
            <span className="sr-only">Ordenar por</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as SortKey)}
              className="bg-transparent border-none font-bold text-[var(--color-aqpi-gold)] focus:ring-0 cursor-pointer p-0 text-right"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {count > 0 ? (
          <BookGrid books={visibleBooks} />
        ) : (
          <EmptyState
            title="Nenhum livro por aqui"
            description="Nenhum livro do acervo bate com esses filtros. Tente afrouxar a busca ou limpar as categorias."
          />
        )}
      </div>
    </div>
  );
}
