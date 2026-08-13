import type { Category } from './categories';

export type BookStatus = 'disponivel' | 'reservado' | 'trocado';

export interface Book {
  id: string;
  slug: string;
  title: string;
  author: string;
  year: number | string;
  publisher: string;
  category: Category | string;
  coverUrl: string;
  synopsis: string;
  condition: string;
  status: BookStatus | string;
  donatedBy: string;
  fichasRequired: number;
  createdAt: string;
}

export interface Review {
  id: string;
  slug: string;
  bookId: string;
  authorName: string;
  title: string;
  lead: string;
  body: string;
  category: Category | string;
  readingTimeMinutes: number | string;
  publishedAt: string;
}
