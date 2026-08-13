import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SkeletonBookGrid } from '@/components/SkeletonBookCard';

export default function LoadingLivro() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-white dark:bg-[var(--color-aqpi-navy-dark)]">
        <div className="bg-[var(--color-aqpi-cream)] dark:bg-[var(--color-aqpi-navy)] border-b border-[var(--color-aqpi-sage)]/20 py-8 md:py-16">
          <div className="max-w-[1280px] mx-auto px-6">
            <div className="skeleton h-5 w-44 rounded mb-10" aria-hidden="true" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-20">
              <div className="lg:col-span-4">
                <div className="skeleton rounded-r-2xl" style={{ aspectRatio: '2/3' }} aria-hidden="true" />
              </div>
              <div className="lg:col-span-8 space-y-5" aria-busy="true" aria-label="Carregando livro…">
                <div className="skeleton h-4 w-24 rounded-full" aria-hidden="true" />
                <div className="skeleton h-10 w-4/5 rounded" aria-hidden="true" />
                <div className="skeleton h-5 w-1/3 rounded" aria-hidden="true" />
                <div className="space-y-3 pt-4">
                  <div className="skeleton h-4 w-full rounded" aria-hidden="true" />
                  <div className="skeleton h-4 w-full rounded" aria-hidden="true" />
                  <div className="skeleton h-4 w-2/3 rounded" aria-hidden="true" />
                </div>
                <div className="skeleton h-12 w-52 rounded-full" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
        <div className="max-w-[1280px] mx-auto px-6 py-16">
          <div className="skeleton h-8 w-64 rounded mb-8" aria-hidden="true" />
          <SkeletonBookGrid count={4} />
        </div>
      </main>
      <Footer />
    </>
  );
}
