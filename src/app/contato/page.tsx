import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Mail, MapPin } from 'lucide-react';
import type { Metadata } from 'next';

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export const metadata: Metadata = {
  title: 'Contato',
  description: 'Dúvida sobre uma troca, sugestão de livro ou vontade de conversar? Fale com a AQPI.',
  alternates: { canonical: '/contato' },
  openGraph: {
    title: 'Contato | AQPI',
    description: 'Fale com a AQPI.',
    url: '/contato',
    type: 'website',
  },
};

export default function Contato() {
  return (
    <>
      <Header />
      <main className="flex-1 bg-background py-20 md:py-32">
        <div className="max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-12">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-aqpi-navy)] dark:text-[var(--color-aqpi-cream)] tracking-tight mb-6">
                Vamos conversar?
              </h1>
              <p className="text-xl text-foreground leading-relaxed">
                Tem dúvidas sobre o sistema de fichas? Quer sugerir uma melhoria ou relatar um problema? Estamos de ouvidos abertos.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-5 text-foreground font-medium text-lg">
                <div className="w-14 h-14 rounded-full bg-card flex items-center justify-center text-[var(--color-aqpi-terracotta)] shadow-sm border border-border">
                  <Mail size={24} />
                </div>
                <span>ola@aqpi.com.br</span>
              </div>
              <div className="flex items-center gap-5 text-foreground font-medium text-lg">
                <div className="w-14 h-14 rounded-full bg-card flex items-center justify-center text-[var(--color-aqpi-terracotta)] shadow-sm border border-border">
                  <InstagramIcon size={24} />
                </div>
                <span>@aqpi</span>
              </div>
              <div className="flex items-center gap-5 text-foreground font-medium text-lg">
                <div className="w-14 h-14 rounded-full bg-card flex items-center justify-center text-[var(--color-aqpi-terracotta)] shadow-sm border border-border">
                  <MapPin size={24} />
                </div>
                <span>São Paulo, SP — Brasil</span>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 md:p-12 rounded-3xl shadow-lg border border-border">
            <form className="space-y-6">
              <div className="space-y-3">
                <Label htmlFor="name" className="text-[var(--color-aqpi-navy)] dark:text-[var(--color-aqpi-cream)] font-bold text-base">Seu nome</Label>
                <Input id="name" placeholder="Como gosta de ser chamado?" className="bg-background border-transparent h-14 text-base" />
              </div>
              <div className="space-y-3">
                <Label htmlFor="email" className="text-[var(--color-aqpi-navy)] dark:text-[var(--color-aqpi-cream)] font-bold text-base">Seu e-mail</Label>
                <Input id="email" type="email" placeholder="Para podermos responder" className="bg-background border-transparent h-14 text-base" />
              </div>
              <div className="space-y-3">
                <Label htmlFor="message" className="text-[var(--color-aqpi-navy)] dark:text-[var(--color-aqpi-cream)] font-bold text-base">Mensagem</Label>
                <textarea 
                  id="message" 
                  rows={5}
                  className="flex w-full rounded-xl border border-input bg-background px-4 py-4 text-base ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-aqpi-sage)] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 border-transparent resize-none"
                  placeholder="O que você quer nos dizer?"
                />
              </div>
              <Button type="button" className="w-full h-14 bg-[var(--color-aqpi-navy)] text-white hover:bg-[var(--color-aqpi-navy)]/90 text-lg font-bold tracking-wide rounded-xl mt-4">
                Enviar mensagem
              </Button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
