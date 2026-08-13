import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AcervoBrowser } from '@/components/AcervoBrowser';
import booksData from '@/data/books.json';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Acervo',
  description: `Explore os ${booksData.length} livros disponíveis para troca na AQPI. Use suas fichas para resgatar sua próxima leitura.`,
  alternates: { canonical: '/acervo' },
  openGraph: {
    title: 'Acervo | AQPI',
    description: 'Explore nossa coleção de livros disponíveis para troca.',
    url: '/acervo',
    type: 'website',
  },
};

export default function Acervo() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-background min-h-screen">
        <div className="bg-[var(--color-aqpi-navy)] py-16 md:py-24 text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-aqpi-cream)] mb-4 tracking-tight">Acervo</h1>
          <p className="text-lg md:text-xl text-[var(--color-aqpi-sage)] max-w-2xl mx-auto">
            Explore nossa coleção de livros disponíveis para troca. Use suas fichas para resgatar sua próxima leitura.
          </p>
        </div>
        <div className="max-w-[1280px] mx-auto px-6 py-12 md:py-20">
          <AcervoBrowser books={booksData} />
        </div>
      </main>
      <Footer />
    </>
  );
}
