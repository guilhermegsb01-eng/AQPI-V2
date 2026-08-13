'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useTheme } from 'next-themes';
import { Moon, Sun, Ticket, Menu, X } from 'lucide-react';
import { AqpiLogo } from './AqpiLogo';
import userData from '@/data/user.json';

const navLinks = [
  { href: '/acervo',       label: 'Acervo'       },
  { href: '/resenhas',     label: 'Resenhas'     },
  { href: '/como-funciona',label: 'Como Funciona' },
  { href: '/sobre',        label: 'Sobre'        },
  { href: '/contato',      label: 'Contato'      },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { fichasBalance } = userData;

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 64);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isDark = resolvedTheme === 'dark';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[rgba(245,243,239,0.85)] backdrop-blur-md border-b border-[rgba(29,61,92,0.08)]'
            : 'bg-[var(--color-aqpi-cream)]'
        }`}
      >
        <div className="max-w-[1280px] mx-auto flex h-14 items-center justify-between px-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <AqpiLogo
              variant="navy"
              className={`h-8 w-8 transition-transform duration-300 group-hover:scale-110 ${scrolled ? 'scale-[0.92]' : 'scale-100'}`}
            />
            <span
              className={`font-bold text-lg tracking-tight hidden sm:inline-block transition-transform duration-300 ${scrolled ? 'scale-[0.92]' : 'scale-100'}`}
              style={{ color: 'var(--color-aqpi-navy)' }}
            >
              AQPI
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Navegação principal">
            {navLinks.map(({ href, label }) => (
              <Link key={href} href={href} className="nav-link text-sm font-bold" style={{ color: 'var(--color-aqpi-navy)' }}>
                {label}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-3">
            {/* Fichas chip */}
            <div
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-label"
              style={{
                border: '1px solid rgba(208,176,136,0.4)',
                color: '#D0B088',
              }}
              aria-label={`${fichasBalance} fichas disponíveis`}
            >
              <Ticket size={14} />
              <span>{fichasBalance} fichas</span>
            </div>

            {/* Dark mode toggle */}
            {mounted && (
              <button
                onClick={() => setTheme(isDark ? 'light' : 'dark')}
                className="w-8 h-8 flex items-center justify-center rounded-full transition-colors duration-200 hover:bg-black/5"
                style={{ color: 'var(--color-aqpi-navy)' }}
                aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
              >
                {isDark ? <Sun size={17} /> : <Moon size={17} />}
              </button>
            )}

            {/* Entrar button */}
            <button
              className="btn-primary hidden sm:inline-flex"
              style={{ padding: '8px 18px', fontSize: '14px' }}
              aria-label="Entrar na plataforma"
            >
              Entrar
            </button>

            {/* Mobile menu toggle */}
            <button
              className="md:hidden w-8 h-8 flex items-center justify-center hover:bg-black/5 rounded-full"
              style={{ color: 'var(--color-aqpi-navy)' }}
              onClick={() => setMobileOpen(prev => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label="Abrir menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Nav Drawer */}
      <div
        id="mobile-nav"
        className={`fixed inset-0 z-40 transition-all duration-300 md:hidden ${
          mobileOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div
          className="absolute inset-0 bg-black/50"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
        <nav
          className={`absolute top-14 left-0 right-0 transition-transform duration-300 ${
            mobileOpen ? 'translate-y-0' : '-translate-y-4'
          }`}
          style={{ background: 'var(--color-aqpi-cream)' }}
          aria-label="Menu mobile"
        >
          <div className="flex flex-col divide-y divide-black/5 px-6 border-b border-[rgba(29,61,92,0.08)]">
            {navLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="py-4 text-base font-bold transition-colors"
                style={{ color: 'var(--color-aqpi-navy)' }}
                onClick={() => setMobileOpen(false)}
              >
                {label}
              </Link>
            ))}
            <div className="py-4 flex items-center justify-between">
              <div
                className="flex items-center gap-1.5 text-label"
                style={{ color: '#D0B088' }}
              >
                <Ticket size={14} /> {fichasBalance} fichas
              </div>
              <button className="btn-primary" style={{ padding: '8px 18px', fontSize: '14px' }}>
                Entrar
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Spacer so content doesn't hide under fixed header */}
      <div className="h-14" aria-hidden="true" />
    </>
  );
}
