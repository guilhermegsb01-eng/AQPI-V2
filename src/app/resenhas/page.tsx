import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { ReviewCard } from '@/components/ReviewCard';
import reviewsData from '@/data/reviews.json';

export default function Resenhas() {
  const categories = ['Todas', 'Clássicos', 'Não-ficção', 'Desenvolvimento Pessoal', 'Ficção'];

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
          <div className="flex flex-wrap gap-4 mb-16 justify-center border-b border-[var(--color-aqpi-sage)]/20 pb-8">
            {categories.map((cat, i) => (
              <button 
                key={i} 
                className={`px-8 py-3 rounded-full font-bold text-sm transition-colors shadow-sm ${
                  i === 0 
                    ? 'bg-[var(--color-aqpi-terracotta)] text-white border border-transparent' 
                    : 'bg-card text-foreground border border-border hover:border-[var(--color-aqpi-terracotta)] hover:text-[var(--color-aqpi-terracotta)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {reviewsData.map(review => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
