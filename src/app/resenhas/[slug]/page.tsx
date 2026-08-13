import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { CategoryBadge } from '@/components/CategoryBadge';
import { ArrowLeft, Clock } from 'lucide-react';
import reviewsData from '@/data/reviews.json';
import booksData from '@/data/books.json';
import { BookCard } from '@/components/BookCard';
import type { Metadata } from 'next';

export function generateStaticParams() {
  return reviewsData.map((review) => ({ slug: review.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const review = reviewsData.find(r => r.slug === slug);

  if (!review) {
    return { title: 'Resenha não encontrada' };
  }

  const book = booksData.find(b => b.id === review.bookId);

  return {
    title: review.title,
    description: review.lead.slice(0, 155),
    authors: [{ name: review.authorName }],
    alternates: { canonical: `/resenhas/${review.slug}` },
    openGraph: {
      title: `${review.title} | AQPI`,
      description: review.lead.slice(0, 155),
      url: `/resenhas/${review.slug}`,
      type: 'article',
      publishedTime: review.publishedAt,
      authors: [review.authorName],
      images: book ? [{ url: book.coverUrl, alt: `Capa de ${book.title}` }] : undefined,
    },
  };
}

export default async function ResenhaIndividual({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const review = reviewsData.find(r => r.slug === slug);

  if (!review) notFound();

  const book = booksData.find(b => b.id === review.bookId);
  const coverUrl = book?.coverUrl || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?q=80&w=800&auto=format&fit=crop';

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <article>
          <header className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center">
            <Image 
              src={coverUrl} 
              alt={review.title}
              fill
              className="object-cover opacity-30"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-aqpi-navy)] via-[var(--color-aqpi-navy)]/80 to-transparent" />
            
            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white mt-20">
              <CategoryBadge category={review.category} className="mb-6 bg-[var(--color-aqpi-terracotta)] text-white hover:bg-[var(--color-aqpi-terracotta)]/90 px-4 py-1.5" />
              <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6 tracking-tight">
                {review.title}
              </h1>
              <div className="flex items-center justify-center gap-4 text-[var(--color-aqpi-sage)] font-bold uppercase tracking-wider text-sm">
                <span>Por {review.authorName}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock size={16} /> {review.readingTimeMinutes} min de leitura</span>
              </div>
            </div>
          </header>

          <div className="max-w-[1280px] mx-auto px-6 py-16 grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8 lg:col-start-3">
              <Link href="/resenhas" className="inline-flex items-center gap-2 text-[var(--color-aqpi-charcoal)] hover:text-[var(--color-aqpi-navy)] font-bold mb-10 transition-colors">
                <ArrowLeft size={18} /> Voltar para as resenhas
              </Link>

              <div className="prose prose-xl max-w-none text-[var(--color-aqpi-charcoal)] leading-relaxed">
                <p className="text-2xl text-[var(--color-aqpi-navy)] font-bold mb-10 border-l-4 border-[var(--color-aqpi-terracotta)] pl-6 leading-normal">
                  {review.lead}
                </p>
                {review.body.split('\n').map((paragraph, idx) => {
                  if (paragraph.startsWith('###')) {
                    return <h3 key={idx} className="text-2xl font-bold mt-10 mb-4 text-[var(--color-aqpi-navy)]">{paragraph.replace('### ', '')}</h3>
                  }
                  if (!paragraph.trim()) return null;
                  return <p key={idx} className="mb-6">{paragraph}</p>
                })}
              </div>
            </div>
            
            {book && (
              <div className="lg:col-span-4 lg:col-start-9 hidden lg:block">
                <div className="sticky top-28 bg-[var(--color-aqpi-cream)] p-6 rounded-2xl border border-[var(--color-aqpi-sage)]/20 shadow-sm">
                  <h4 className="font-bold text-[var(--color-aqpi-navy)] mb-6 uppercase tracking-widest text-sm text-center">Livro Resenhado</h4>
                  <BookCard book={book} />
                </div>
              </div>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
