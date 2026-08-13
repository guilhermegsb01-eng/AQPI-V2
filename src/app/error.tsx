'use client';
import { useEffect } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { EmptyState } from '@/components/EmptyState';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 bg-[var(--color-aqpi-cream)] flex items-center justify-center py-20">
        <EmptyState 
          title="Erro Inesperado" 
          description="Nossa verminha de livros tropeçou em algum fio. Tente novamente em alguns instantes." 
          actionLabel="Voltar para a Home"
          actionHref="/"
        />
      </main>
      <Footer />
    </div>
  );
}
