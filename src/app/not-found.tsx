import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { EmptyState } from '@/components/EmptyState';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-[var(--color-aqpi-cream)] flex items-center justify-center py-20">
        <EmptyState 
          title="Página não encontrada" 
          description="Ops! Parece que essa página foi devorada por uma verminha curiosa ou se perdeu no acervo." 
          actionLabel="Voltar para a Home"
          actionHref="/"
        />
      </main>
      <Footer />
    </div>
  );
}
