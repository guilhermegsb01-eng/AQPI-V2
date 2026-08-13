import Link from 'next/link';
import { HeroSection } from '@/components/HeroSection';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { BookCard } from '@/components/BookCard';
import { ReviewCard } from '@/components/ReviewCard';
import { CategoryCard, type CategoryKey } from '@/components/CategoryCard';
import { ScrollReveal, StaggerContainer } from '@/components/ScrollReveal';
import { BookUp, Ticket, Repeat, BookOpen } from 'lucide-react';
import Image from 'next/image';
import booksData from '@/data/books.json';
import reviewsData from '@/data/reviews.json';

export default function Home() {
  const featuredBooks   = booksData.slice(0, 4);
  const featuredReviews = reviewsData.slice(0, 3);

  const categoryKeys: CategoryKey[] = [
    'ficcao', 'nao-ficcao', 'desenvolvimento-pessoal',
    'filosofia', 'carreira', 'classicos', 'bom-para-comecar',
  ];

  const bookCountByCategory = categoryKeys.reduce<Record<string, number>>((acc, key) => {
    acc[key] = booksData.filter(b => b.category === key).length;
    return acc;
  }, {});

  const steps = [
    { num: '01', icon: <BookUp size={28} strokeWidth={1.5} />, title: 'Doe um livro',      body: 'Cadastre aquele livro que você já leu e não pretende ler novamente. Envie para o acervo.', img: '/images/verminha-passo1.png' },
    { num: '02', icon: <Ticket  size={28} strokeWidth={1.5} />, title: 'Receba uma ficha',  body: 'Ao ter seu livro aprovado, você ganha 1 ficha de troca — a moeda oficial da leitura.', img: '/images/verminha-passo2.png' },
    { num: '03', icon: <Repeat  size={28} strokeWidth={1.5} />, title: 'Escolha outro',     body: 'Use sua ficha para resgatar qualquer livro disponível. Nós cuidamos do envio.', img: '/images/verminha-passo3.png' },
    { num: '04', icon: <BookOpen size={28} strokeWidth={1.5} />, title: 'Leia e repita',     body: 'Aproveite sua nova leitura e, quando terminar, coloque a história de volta em movimento.', img: '/images/verminha-passo4.png' },
  ];

  return (
    <>
      <Header />
      <main className="flex-1">

        {/* ① Hero — seção fria (navy) */}
        <HeroSection />

        {/* ② Como Funciona — seção quente */}
        <section
          id="como-funciona"
          className="py-24 md:py-36 relative overflow-hidden"
          style={{ background: 'var(--color-aqpi-cream)' }}
        >
          {/* Dark mode override */}
          <style>{`.dark #como-funciona { background: #1a2e40 !important; }`}</style>

          <div className="max-w-[1280px] mx-auto px-6">
            <ScrollReveal>
              <div className="mb-16 max-w-xl">
                <span className="text-label mb-3 block" style={{ color: 'var(--color-aqpi-terracotta)' }}>
                  Sistema de Fichas
                </span>
                <h2 className="text-heading-xl" style={{ color: 'var(--color-aqpi-navy)' }}>
                  Como funciona o ciclo?
                </h2>
              </div>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {steps.map(({ num, title, body, img }, i) => (
                <ScrollReveal key={num} delay={i * 0.12} className="h-full">
                  <div
                    className="relative flex flex-col pt-32 pb-8 px-6 rounded-[24px] overflow-hidden h-full group"
                    style={{
                      background: 'rgba(255,255,255,0.7)',
                      border: '1px solid rgba(139,157,131,0.15)',
                    }}
                  >
                    {/* Watermark numeral */}
                    <span className="absolute top-4 left-6 text-watermark text-[var(--color-aqpi-navy)]">
                      {num}
                    </span>

                    {/* Verminha illustration */}
                    <div className="absolute top-0 right-2 w-32 h-32 transition-transform duration-500 group-hover:-translate-y-2 mix-blend-darken brightness-[1.05] contrast-[1.1]">
                      <Image 
                        src={img} 
                        alt={`Passo ${num}`} 
                        fill 
                        className="object-contain object-bottom"
                      />
                    </div>

                    <div className="flex flex-col gap-3 mt-auto relative z-10">
                      <h3
                        className="font-bold text-[var(--color-aqpi-navy)]"
                        style={{
                          fontSize: 'clamp(20px, 2vw, 24px)',
                          letterSpacing: '-0.02em',
                          lineHeight: 1.1
                        }}
                      >
                        {title}
                      </h3>
                      <p className="text-body-md text-[var(--color-aqpi-charcoal)] opacity-80 leading-relaxed">
                        {body}
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.3} className="mt-12 text-center">
              <Link
                href="/como-funciona"
                className="btn-ghost font-bold"
                style={{ fontSize: 16, color: 'var(--color-aqpi-terracotta)' }}
              >
                Entenda todos os detalhes →
              </Link>
            </ScrollReveal>
          </div>
        </section>

        {/* ③ Acervo em destaque */}
        <section
          className="py-24 md:py-36"
          style={{ background: 'var(--color-aqpi-cream)' }}
        >
          <div className="max-w-[1280px] mx-auto px-6">
            <ScrollReveal className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-14">
              <div>
                <span className="text-label mb-3 block" style={{ color: 'var(--color-aqpi-sage)' }}>
                  Acervo
                </span>
                <h2 className="text-heading-xl" style={{ color: 'var(--color-aqpi-navy)' }}>
                  Livros em destaque
                </h2>
                <p
                  className="text-body-md mt-3 max-w-sm"
                  style={{ color: 'var(--color-aqpi-charcoal)' }}
                >
                  Obras incríveis esperando por uma nova estante.
                </p>
              </div>
              <Link href="/acervo" className="btn-secondary flex-shrink-0 hidden md:flex">
                Ver todo o acervo
              </Link>
            </ScrollReveal>

            <StaggerContainer className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
              {featuredBooks.map((book) => (
                <div key={book.id}>
                  <BookCard book={book as any} />
                </div>
              ))}
            </StaggerContainer>

            <div className="mt-10 md:hidden flex justify-center">
              <Link href="/acervo" className="btn-secondary">
                Ver todo o acervo
              </Link>
            </div>
          </div>
        </section>

        {/* ④ Categorias */}
        <section
          className="py-24 md:py-36"
          style={{ background: '#f0f3f5' }} /* Cream levemente azulado */
        >
          <div className="max-w-[1280px] mx-auto px-6">
            <ScrollReveal className="mb-14">
              <span className="text-label mb-3 block" style={{ color: 'var(--color-aqpi-gold)' }}>
                Categorias
              </span>
              <h2 className="text-heading-xl" style={{ color: 'var(--color-aqpi-navy)' }}>
                Navegue por assunto
              </h2>
            </ScrollReveal>

            <StaggerContainer
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4"
              stagger={0.05}
            >
              {categoryKeys.map((key) => (
                <div key={key}>
                  <CategoryCard
                    categoryKey={key}
                    bookCount={bookCountByCategory[key] ?? 0}
                  />
                </div>
              ))}
            </StaggerContainer>
          </div>
        </section>

        {/* ⑤ Resenhas */}
        <section
          className="py-24 md:py-36"
          style={{ background: 'var(--color-aqpi-cream)' }}
        >
          <div className="max-w-[1280px] mx-auto px-6">
            <ScrollReveal className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-14">
              <div>
                <span className="text-label mb-3 block" style={{ color: 'var(--color-aqpi-terracotta)' }}>
                  Editorial
                </span>
                <h2 className="text-heading-xl" style={{ color: 'var(--color-aqpi-navy)' }}>
                  Últimas resenhas
                </h2>
              </div>
              <Link href="/resenhas" className="btn-secondary flex-shrink-0 hidden md:flex">
                Ler mais resenhas
              </Link>
            </ScrollReveal>

            {/* Feature-story layout: 1 large + 2 stacked */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
              {featuredReviews[0] && (
                <ScrollReveal className="lg:col-span-2 h-full">
                  <ReviewCard review={featuredReviews[0]} featured />
                </ScrollReveal>
              )}
              <div className="flex flex-col gap-6">
                {featuredReviews.slice(1).map((review, i) => (
                  <ScrollReveal key={review.id} delay={i * 0.08} className="h-full">
                    <ReviewCard review={review} />
                  </ScrollReveal>
                ))}
              </div>
            </div>

            <div className="mt-10 md:hidden flex justify-center">
              <Link href="/resenhas" className="btn-secondary">
                Ler mais resenhas
              </Link>
            </div>
          </div>
        </section>

        {/* ⑥ Manifesto — seção fria (navy) */}
        <section
          className="py-32 md:py-48 overflow-hidden relative"
          style={{ background: '#1D3D5C' }}
          aria-label="Manifesto AQPI"
        >
          {/* Decorative quote mark */}
          <div
            className="absolute top-10 left-10 text-watermark select-none pointer-events-none leading-none"
            style={{
              fontSize: 'clamp(140px, 20vw, 240px)',
              color: 'var(--color-aqpi-cream)',
              opacity: 0.08,
              fontFamily: 'Georgia, serif',
            }}
            aria-hidden="true"
          >
            "
          </div>

          <div className="relative z-10 max-w-[1200px] mx-auto px-6 space-y-4 md:space-y-6">
            <ScrollReveal delay={0.1}>
              <p className="text-display-lg text-left" style={{ color: 'var(--color-aqpi-cream)' }}>
                Acreditamos que os livros
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <p className="text-display-lg text-center" style={{ color: 'var(--color-aqpi-cream)' }}>
                ganham vida
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.5}>
              <p className="text-display-lg text-right" style={{ color: 'var(--color-aqpi-cream)' }}>
                quando são lidos.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.7} className="pt-16 max-w-[560px] mx-auto text-center flex flex-col items-center">
              <p className="text-body-lg" style={{ color: 'var(--color-aqpi-cream)', opacity: 0.7, lineHeight: 1.8 }}>
                Deixar um livro parado na estante é aprisionar uma história. Na AQPI,
                conectamos leitores que entendem que o verdadeiro valor de um livro
                está na experiência que ele proporciona, não na posse de suas páginas.
              </p>
              
              <Link
                href="/sobre"
                className="btn-ghost mt-8"
                style={{ fontSize: 18, color: 'var(--color-aqpi-gold)' }}
              >
                Nossa história →
              </Link>
            </ScrollReveal>
          </div>
        </section>

        {/* ⑦ CTA Final — navy-dark com acento gold */}
        <section
          className="py-24 md:py-36 text-center px-6 relative overflow-hidden"
          style={{ background: 'var(--color-aqpi-navy-dark)' }}
        >
          {/* Background text decoration */}
          <div
            className="absolute inset-0 flex items-center justify-center font-black select-none pointer-events-none"
            style={{
              fontSize: 'clamp(80px, 20vw, 280px)',
              color: 'rgba(255,255,255,0.06)',
              letterSpacing: '-0.04em',
            }}
            aria-hidden="true"
          >
            AQPI
          </div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-8">
            <ScrollReveal>
              <h2
                className="text-heading-xl"
                style={{ color: '#F5F3EF', letterSpacing: '-0.02em' }}
              >
                Pronto para fazer seu primeiro livro circular?
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.1}>
              <p className="text-body-lg" style={{ color: 'rgba(245,243,239,0.88)' }}>
                Junte-se à nossa comunidade e transforme sua biblioteca pessoal em
                uma experiência coletiva.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <Link
                href="/acervo"
                className="btn-primary inline-flex mt-4"
                style={{ fontSize: 17, padding: '16px 36px' }}
              >
                Começar a trocar
              </Link>
            </ScrollReveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
