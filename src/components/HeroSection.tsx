'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, useScroll, useTransform, type Transition, type Variants } from 'framer-motion';
import { useCountUp } from '@/lib/useCountUp';

// Spring easing for slide-in
const springTransition: Transition = { type: 'spring', stiffness: 100, damping: 20 };

const wordVariants: Variants = {
  hidden:  { opacity: 0, y: 24, filter: 'blur(4px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: springTransition },
};

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};

interface MetricChipProps {
  end: number;
  label: string;
  prefix?: string;
  suffix?: string;
}

function MetricChip({ end, label, prefix = '', suffix = '+' }: MetricChipProps) {
  const { ref, display } = useCountUp({ end, suffix, prefix, duration: 1400 });
  return (
    <div
      ref={ref as React.RefObject<HTMLDivElement>}
      className="flex flex-col px-5 py-2.5 rounded-2xl bg-white/40 backdrop-blur-sm border border-[var(--color-aqpi-sage)]/20 shadow-sm"
    >
      <span
        className="font-black tabular-nums text-[var(--color-aqpi-navy)]"
        style={{ fontSize: 'clamp(20px, 2.5vw, 24px)', letterSpacing: '-0.02em', lineHeight: 1.1 }}
      >
        {display}
      </span>
      <span className="text-label text-[var(--color-aqpi-charcoal)] opacity-70">
        {label}
      </span>
    </div>
  );
}

export function HeroSection() {
  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 1000], [0, 300]); // 0.3x speed

  return (
    <section className="relative mesh-bg pt-32 pb-24 md:pt-40 md:pb-32 min-h-[90svh] flex items-center">
      <div className="mesh-blob" />
      
      <div className="relative z-10 max-w-[1280px] w-full mx-auto px-6 grid grid-cols-1 lg:grid-cols-[55%_45%] gap-12 items-center">

        {/* ── Left: Text content ── */}
        <div className="flex flex-col gap-8 z-20">
          
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, ...springTransition }}
            className="text-label text-[var(--color-aqpi-sage)]"
          >
            Plataforma de troca de livros
          </motion.div>

          {/* Headline — word by word stagger */}
          <motion.h1
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-x-4 gap-y-1 text-display-xl text-[var(--color-aqpi-navy)]"
            aria-label="Conectando leitores a livros que transformam."
          >
            {['Conectando', 'leitores', 'a'].map((word, i) => (
              <motion.span key={i} variants={wordVariants} className="block">
                {word}
              </motion.span>
            ))}
            <motion.span
              variants={wordVariants}
              className="block relative"
            >
              <span className="text-transparent" style={{ WebkitTextStroke: '2px var(--color-aqpi-gold)' }}>livros</span>
            </motion.span>
            {['que', 'transformam'].map((word, i) => (
              <motion.span key={`b-${i}`} variants={wordVariants} className="block">
                {word}
              </motion.span>
            ))}
            <motion.span
              variants={wordVariants}
              className="block text-[var(--color-aqpi-terracotta)]"
              aria-hidden="true"
            >
              .
            </motion.span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, ...springTransition }}
            className="text-body-lg max-w-lg text-[var(--color-aqpi-charcoal)]/65 font-medium"
          >
            Descubra resenhas autênticas e troque livros com outros apaixonados por leitura de forma simples e sustentável.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, ...springTransition }}
            className="flex flex-col sm:flex-row gap-4 mt-2"
          >
            <Link href="/acervo" className="btn-primary text-center justify-center">
              Explorar acervo
            </Link>
            <Link href="/como-funciona" className="btn-secondary text-center justify-center">
              Ver como funciona
            </Link>
          </motion.div>

          {/* Metrics chips */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, ...springTransition }}
            className="flex flex-wrap gap-4 pt-6"
          >
            <MetricChip end={500}  label="Resenhas"  />
            <MetricChip end={1200} label="Livros" />
            <MetricChip end={1000} label="Leitores" />
          </motion.div>
        </div>

        {/* ── Right: Floating illustration with Parallax ── */}
        <motion.div
          style={{ y: parallaxY }}
          className="relative flex items-center justify-center w-full h-[500px] lg:h-[700px] lg:-mb-32 z-10 pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, type: 'spring', bounce: 0.3 }}
            className="relative w-full h-full"
          >
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="relative w-full h-full drop-shadow-2xl mix-blend-darken brightness-[1.05] contrast-[1.1]"
              >
                <Image
                  src="/images/hero-illustration.png"
                  alt="Mascote AQPI — verminha de livro contemplando"
                  fill
                  className="object-contain object-bottom"
                priority
                sizes="(max-width: 1024px) 80vw, 45vw"
                data-verminha="true"
              />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
