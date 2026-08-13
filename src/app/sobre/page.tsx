import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Sobre',
  description: 'A AQPI nasceu de uma ideia simples: livro parado em estante não transforma ninguém. Conheça a história e o propósito do projeto.',
  alternates: { canonical: '/sobre' },
  openGraph: {
    title: 'Sobre | AQPI',
    description: 'Livro parado em estante não transforma ninguém. Conheça a AQPI.',
    url: '/sobre',
    type: 'website',
  },
};

export default function Sobre() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-background">
        <section className="bg-[var(--color-aqpi-navy)] py-20 md:py-32 text-center px-6">
          <div className="max-w-4xl mx-auto space-y-10">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[var(--color-aqpi-cream)] leading-tight tracking-tight">
              A Quem Pode Interessar
            </h1>
            <p className="text-xl md:text-2xl text-[var(--color-aqpi-sage)] font-medium leading-relaxed">
              Livros são sementes. Mantê-los guardados em uma estante fechada é negar-lhes a chance de florescer na mente de outro leitor.
            </p>
          </div>
        </section>

        <section className="max-w-[1000px] mx-auto px-6 py-20 md:py-32">
          <div className="prose prose-xl prose-headings:text-[var(--color-aqpi-navy)] dark:prose-headings:text-[var(--color-aqpi-cream)] prose-p:text-foreground max-w-none leading-relaxed">
            <h2 className="text-3xl md:text-4xl font-bold mb-8">Por que AQPI?</h2>
            <p>
              &ldquo;A Quem Pode Interessar&rdquo; é a saudação clássica de cartas abertas. É uma entrega ao desconhecido. Quando você solta um livro no mundo, você não sabe quem será o próximo a lê-lo, mas sabe que chegará às mãos de alguém que precisa daquelas palavras.
            </p>
            <p>
              Nossa missão nasceu de uma inquietação: ver bibliotecas pessoais repletas de obras incríveis acumulando poeira, enquanto tantas pessoas desejam acesso a novas leituras. Queríamos criar um sistema onde a moeda de troca fosse a própria cultura.
            </p>
            
            <h2 className="text-3xl md:text-4xl font-bold mt-16 mb-8">Nossos Pilares</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 not-prose mt-8 mb-16">
              <div className="bg-card dark:bg-[#1a2e40] p-8 rounded-2xl border border-border shadow-sm">
                <h3 className="text-2xl font-bold text-[var(--color-aqpi-navy)] dark:text-[var(--color-aqpi-cream)] mb-4">Sustentabilidade</h3>
                <p className="text-foreground leading-relaxed">Aumentar o ciclo de vida de cada livro impresso, reduzindo a necessidade de novas impressões e o consumo desenfreado.</p>
              </div>
              <div className="bg-card dark:bg-[#1a2e40] p-8 rounded-2xl border border-border shadow-sm">
                <h3 className="text-2xl font-bold text-[var(--color-aqpi-navy)] dark:text-[var(--color-aqpi-cream)] mb-4">Comunidade</h3>
                <p className="text-foreground leading-relaxed">Conectar pessoas com interesses semelhantes através das resenhas, do cuidado no envio e do amor compartilhado pelas histórias.</p>
              </div>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold mt-16 mb-8">Conheça quem está por trás</h2>
            <p>
              A AQPI é mantida por uma pequena equipe apaixonada por literatura, tecnologia e design.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 not-prose mt-10">
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-[var(--color-aqpi-terracotta)] flex-shrink-0 shadow-inner"></div>
                <div>
                  <h4 className="text-xl font-bold text-[var(--color-aqpi-navy)] dark:text-[var(--color-aqpi-cream)] mb-1">Eduarda</h4>
                  <p className="text-[var(--color-aqpi-sage)] font-bold uppercase tracking-wider text-sm">Curadoria & Conteúdo</p>
                </div>
              </div>
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-[var(--color-aqpi-gold)] flex-shrink-0 shadow-inner"></div>
                <div>
                  <h4 className="text-xl font-bold text-[var(--color-aqpi-navy)] dark:text-[var(--color-aqpi-cream)] mb-1">Guilherme</h4>
                  <p className="text-[var(--color-aqpi-sage)] font-bold uppercase tracking-wider text-sm">Tecnologia & Produto</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
