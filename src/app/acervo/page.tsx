import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BookGrid } from '@/components/BookGrid';
import { BookFilters } from '@/components/BookFilters';
import booksData from '@/data/books.json';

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
          <div className="flex flex-col lg:flex-row gap-10">
            <aside className="w-full lg:w-80 flex-shrink-0">
              <BookFilters />
            </aside>
            <div className="flex-1">
              <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-foreground">
                <span className="font-bold text-lg">{booksData.length} livros encontrados</span>
                <select className="bg-transparent border-none font-bold text-[var(--color-aqpi-gold)] focus:ring-0 cursor-pointer p-0 text-right">
                  <option>Mais recentes</option>
                  <option>Ordem alfabética</option>
                  <option>Mais procurados</option>
                </select>
              </div>
              <BookGrid books={booksData} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
