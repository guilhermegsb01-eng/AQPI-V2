import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { CategoryBadge } from '@/components/CategoryBadge';
import { BookCard } from '@/components/BookCard';
import { Ticket, ArrowLeft, Info } from 'lucide-react';
import booksData from '@/data/books.json';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return booksData.map((book) => ({ slug: book.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const book = booksData.find(b => b.slug === slug);

  if (!book) {
    return { title: 'Livro não encontrado' };
  }

  const description = `${book.title}, de ${book.author} (${book.publisher}, ${book.year}). ${book.synopsis}`.slice(0, 155);

  return {
    title: `${book.title} — ${book.author}`,
    description,
    alternates: { canonical: `/acervo/${book.slug}` },
    openGraph: {
      title: `${book.title} | AQPI`,
      description,
      url: `/acervo/${book.slug}`,
      type: 'book',
      images: [{ url: book.coverUrl, alt: `Capa de ${book.title}` }],
    },
  };
}

export default async function LivroIndividual({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const book = booksData.find(b => b.slug === slug);
  
  if (!book) {
    notFound();
  }

  const relatedBooks = booksData.filter(b => b.category === book.category && b.id !== book.id).slice(0, 4);

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <div className="bg-[var(--color-aqpi-cream)] border-b border-[var(--color-aqpi-sage)]/20 py-8 md:py-16">
          <div className="max-w-[1280px] mx-auto px-6">
            <Link href="/acervo" className="inline-flex items-center gap-2 text-[var(--color-aqpi-charcoal)] hover:text-[var(--color-aqpi-navy)] font-bold mb-10 transition-colors">
              <ArrowLeft size={18} /> Voltar para o acervo
            </Link>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-20">
              <div className="lg:col-span-4 relative aspect-[2/3] shadow-2xl rounded-r-2xl overflow-hidden border-l-[8px] border-[var(--color-aqpi-charcoal)]/10">
                <Image 
                  src={book.coverUrl} 
                  alt={`Capa de ${book.title}`}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              
              <div className="lg:col-span-8 flex flex-col justify-center space-y-10">
                <div>
                  <CategoryBadge category={book.category} className="mb-6 px-4 py-1.5 text-sm" />
                  <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-[var(--color-aqpi-navy)] leading-tight mb-4 tracking-tight">
                    {book.title}
                  </h1>
                  <p className="text-2xl text-[var(--color-aqpi-charcoal)] font-medium">Por {book.author}</p>
                </div>
                
                <div className="flex flex-wrap gap-x-12 gap-y-6 text-sm bg-white p-8 rounded-2xl border border-[var(--color-aqpi-sage)]/20 shadow-sm">
                  <div>
                    <span className="block text-[var(--color-aqpi-sage)] font-bold uppercase tracking-widest mb-1 text-xs">Ano</span>
                    <span className="text-[var(--color-aqpi-navy)] font-bold text-lg">{book.year}</span>
                  </div>
                  <div>
                    <span className="block text-[var(--color-aqpi-sage)] font-bold uppercase tracking-widest mb-1 text-xs">Editora</span>
                    <span className="text-[var(--color-aqpi-navy)] font-bold text-lg">{book.publisher}</span>
                  </div>
                  <div>
                    <span className="block text-[var(--color-aqpi-sage)] font-bold uppercase tracking-widest mb-1 text-xs">Condição</span>
                    <span className="text-[var(--color-aqpi-navy)] font-bold text-lg capitalize">{book.condition}</span>
                  </div>
                  <div>
                    <span className="block text-[var(--color-aqpi-sage)] font-bold uppercase tracking-widest mb-1 text-xs">Status</span>
                    <span className="text-[var(--color-aqpi-navy)] font-bold text-lg capitalize">{book.status}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-bold text-[var(--color-aqpi-navy)]">Sinopse</h3>
                  <p className="text-[var(--color-aqpi-charcoal)] leading-relaxed text-lg max-w-3xl">{book.synopsis}</p>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row gap-6 items-center border-t border-[var(--color-aqpi-sage)]/20">
                  <Button 
                    disabled={book.status !== 'disponivel'} 
                    className="w-full sm:w-auto bg-[var(--color-aqpi-terracotta)] hover:bg-[var(--color-aqpi-terracotta)]/90 text-white rounded-full px-12 py-8 text-xl font-bold shadow-xl flex items-center gap-3 disabled:opacity-50 transition-all hover:scale-105"
                  >
                    <Ticket size={24} />
                    {book.status === 'disponivel' ? `Trocar por ${book.fichasRequired} ficha` : 'Indisponível'}
                  </Button>
                  <p className="text-sm text-[var(--color-aqpi-sage)] flex items-center gap-2 font-medium">
                    <Info size={16} /> Este livro está no acervo de um leitor
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {relatedBooks.length > 0 && (
          <div className="py-24 max-w-[1280px] mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-aqpi-navy)] mb-12">Outros leitores também trocaram</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {relatedBooks.map(b => (
                <BookCard key={b.id} book={b} />
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
