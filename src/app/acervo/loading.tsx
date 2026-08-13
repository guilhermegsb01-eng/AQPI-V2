import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SkeletonBookGrid } from '@/components/SkeletonBookCard';

export default function LoadingAcervo() {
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
              <div className="skeleton h-[520px] rounded-xl" aria-hidden="true" />
            </aside>
            <div className="flex-1">
              <div className="mb-8 flex justify-between items-center">
                <div className="skeleton h-6 w-44 rounded" aria-hidden="true" />
                <div className="skeleton h-6 w-32 rounded" aria-hidden="true" />
              </div>
              <SkeletonBookGrid count={8} />
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
