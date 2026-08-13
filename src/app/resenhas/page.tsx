import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ResenhasBrowser } from '@/components/ResenhasBrowser';
import reviewsData from '@/data/reviews.json';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Resenhas',
  description: 'Leituras comentadas por quem passou pelo acervo da AQPI. Descubra seu próximo livro antes de gastar sua ficha.',
  alternates: { canonical: '/resenhas' },
  openGraph: {
    title: 'Resenhas | AQPI',
    description: 'Leituras comentadas por quem passou pelo acervo da AQPI.',
    url: '/resenhas',
    type: 'website',
  },
};

export default function Resenhas() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-background min-h-screen">
        <section className="bg-[var(--color-aqpi-navy)] py-20 md:py-28 text-center px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-[var(--color-aqpi-cream)] mb-6 tracking-tight">O que estamos lendo?</h1>
          <p className="text-lg md:text-xl text-[var(--color-aqpi-sage)] max-w-2xl mx-auto">
            Resenhas curadas, perspectivas autênticas e dicas preciosas para a sua próxima escolha no acervo.
          </p>
        </section>
        
        <section className="max-w-[1280px] mx-auto px-6 py-16">
          <ResenhasBrowser reviews={reviewsData} />
        </section>
      </main>
      <Footer />
    </>
  );
}
