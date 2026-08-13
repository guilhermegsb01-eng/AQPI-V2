import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Stepper } from '@/components/Stepper';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BookPlus, CheckCircle, Ticket, BookOpen } from 'lucide-react';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Como funciona',
  description: 'Doe um livro, ganhe uma ficha, resgate outro. Entenda em quatro passos como funciona a troca de livros por fichas na AQPI.',
  alternates: { canonical: '/como-funciona' },
  openGraph: {
    title: 'Como funciona | AQPI',
    description: 'Doe um livro, ganhe uma ficha, resgate outro. Em quatro passos.',
    url: '/como-funciona',
    type: 'website',
  },
};

export default function ComoFunciona() {
  const steps = [
    {
      title: 'Cadastre seu livro',
      description: 'Crie uma conta, tire algumas fotos e preencha as informações básicas do livro que você quer desapegar (título, autor, sinopse, condição).',
      icon: <BookPlus size={24} />
    },
    {
      title: 'Aprovação e listagem no acervo',
      description: 'Nossa equipe revisa o cadastro para garantir que as informações estão corretas. Assim que aprovado, seu livro fica disponível para outros leitores.',
      icon: <CheckCircle size={24} />
    },
    {
      title: 'Receba sua ficha',
      description: 'Após a aprovação, você ganha 1 ficha de troca instantaneamente. Essa é a moeda da nossa comunidade para manter os livros circulando.',
      icon: <Ticket size={24} />
    },
    {
      title: 'Escolha um novo livro',
      description: 'Use sua ficha para resgatar qualquer livro disponível no acervo. Você só paga o frete para receber a sua próxima aventura em casa.',
      icon: <BookOpen size={24} />
    }
  ];

  const faqs = [
    { question: 'Quanto custa participar?', answer: 'A participação na plataforma é 100% gratuita. Você só arca com os custos de envio dos livros pelos Correios (Impresso Módico).' },
    { question: 'Qualquer livro pode ser trocado?', answer: 'Aceitamos literatura, não-ficção, desenvolvimento pessoal, entre outros. Não aceitamos livros didáticos, apostilas, revistas ou materiais com danos severos.' },
    { question: 'As fichas expiram?', answer: 'Não! Suas fichas não têm validade. Você pode cadastrar um livro hoje e usar a ficha daqui a um ano.' },
    { question: 'E se o meu livro nunca for solicitado?', answer: 'A ficha é sua a partir do momento em que o livro é aprovado no acervo, independentemente de quando ele for solicitado por outro leitor.' },
    { question: 'Como funciona o envio?', answer: 'Quem solicita o livro paga o frete antecipadamente pela plataforma. Quem envia recebe uma etiqueta pronta para colar no pacote e despachar nos Correios.' },
    { question: 'Posso comprar fichas em vez de doar?', answer: 'No momento, o foco da AQPI é incentivar a circulação orgânica de livros. As fichas são adquiridas exclusivamente através do desapego de obras.' }
  ];

  return (
    <>
      <Header />
      <main className="flex-1 bg-background">
        <section className="bg-[var(--color-aqpi-cream)] dark:bg-[#1a2e40] border-b border-border py-20 md:py-32 text-center px-6">
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[var(--color-aqpi-navy)] dark:text-[var(--color-aqpi-cream)] tracking-tight">O ciclo da leitura solidária</h1>
            <p className="text-xl text-foreground leading-relaxed">
              Nosso sistema foi desenhado para ser justo, simples e transparente. Veja como é fácil manter suas histórias em movimento.
            </p>
          </div>
        </section>

        <section className="py-20 md:py-32 max-w-[1280px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-[var(--color-aqpi-navy)] dark:text-[var(--color-aqpi-cream)] mb-12">Passo a passo</h2>
            <Stepper steps={steps} />
          </div>
          <div className="bg-card dark:bg-[#1a2e40] p-10 rounded-3xl border border-border h-fit">
            <h2 className="text-2xl font-bold text-[var(--color-aqpi-navy)] dark:text-[var(--color-aqpi-cream)] mb-6">Perguntas Frequentes</h2>
            <Accordion multiple={false} className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-b-[var(--color-aqpi-sage)]/30">
                  <AccordionTrigger className="text-left font-bold text-[var(--color-aqpi-navy)] dark:text-white hover:text-[var(--color-aqpi-terracotta)] text-lg">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-foreground text-base leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        <section className="bg-[var(--color-aqpi-terracotta)] py-20 text-center px-6">
          <div className="max-w-2xl mx-auto space-y-8 text-white">
            <h2 className="text-3xl md:text-4xl font-bold">Ainda tem dúvidas?</h2>
            <p className="text-lg opacity-90">Nossa equipe está pronta para te ajudar a entender o processo ou resolver qualquer problema.</p>
            <Link href="/contato">
              <Button className="bg-[var(--color-aqpi-gold)] text-[var(--color-aqpi-navy)] hover:bg-[var(--color-aqpi-gold)]/90 rounded-full px-10 py-6 text-lg font-bold">
                Falar com o suporte
              </Button>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
