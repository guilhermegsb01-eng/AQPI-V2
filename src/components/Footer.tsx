import Link from 'next/link';
import { AqpiLogo } from './AqpiLogo';
import { Mail } from 'lucide-react';

const InstagramIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export function Footer() {
  return (
    <footer style={{ background: 'var(--color-aqpi-navy)' }} className="text-[var(--color-aqpi-cream)]">
      {/* Decorative separator */}
      <div className="text-center py-8" style={{ borderBottom: '1px solid rgba(245,243,239,0.08)' }}>
        <span
          className="tracking-[0.3em]"
          style={{ color: 'rgba(208,176,136,0.4)', fontSize: 22 }}
          aria-hidden="true"
        >
          · · ·
        </span>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 py-14 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="space-y-5 md:col-span-2">
          <Link href="/" className="flex items-center gap-3 group w-fit">
            <AqpiLogo variant="cream" className="h-9 w-9 transition-transform duration-300 group-hover:scale-110" />
            <span className="font-bold text-2xl tracking-tight">AQPI</span>
          </Link>
          <p className="text-body-md max-w-xs" style={{ color: 'rgba(245,243,239,0.65)' }}>
            Livros que circulam, ideias que ficam.
          </p>
          <p className="text-label" style={{ color: 'var(--color-aqpi-gold)' }}>
            Troque. Leia. Repita.
          </p>
          <div className="flex gap-4 pt-2">
            <a
              href="https://instagram.com/aqpi"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--color-aqpi-terracotta)] transition-colors duration-200"
              style={{ color: 'rgba(245,243,239,0.4)' }}
              aria-label="Instagram da AQPI"
            >
              <InstagramIcon size={20} />
            </a>
            <a
              href="mailto:ola@aqpi.com.br"
              className="hover:text-[var(--color-aqpi-terracotta)] transition-colors duration-200"
              style={{ color: 'rgba(245,243,239,0.4)' }}
              aria-label="E-mail da AQPI"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>

        {/* Plataforma */}
        <div className="space-y-5">
          <h4 className="text-label" style={{ color: 'var(--color-aqpi-gold)' }}>
            Plataforma
          </h4>
          <ul className="space-y-3">
            {[
              { href: '/acervo', label: 'Explorar Acervo' },
              { href: '/como-funciona', label: 'Como Funciona' },
              { href: '#', label: 'Fazer Login' },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-caption hover:text-[var(--color-aqpi-cream)] transition-colors duration-200"
                  style={{ color: 'rgba(245,243,239,0.55)' }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Conteúdo */}
        <div className="space-y-5">
          <h4 className="text-label" style={{ color: 'var(--color-aqpi-gold)' }}>
            Conteúdo
          </h4>
          <ul className="space-y-3">
            {[
              { href: '/resenhas', label: 'Resenhas' },
              { href: '/sobre', label: 'Nossa História' },
              { href: '/contato', label: 'Central de Ajuda' },
            ].map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="text-caption hover:text-[var(--color-aqpi-cream)] transition-colors duration-200"
                  style={{ color: 'rgba(245,243,239,0.55)' }}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="max-w-[1280px] mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4"
        style={{ borderTop: '1px solid rgba(245,243,239,0.08)' }}
      >
        <p className="text-caption" style={{ color: 'rgba(245,243,239,0.35)' }}>
          &copy; {new Date().getFullYear()} A Quem Pode Interessar — Todos os direitos reservados.
        </p>
        <div className="flex gap-6">
          {['Termos de Uso', 'Privacidade'].map(label => (
            <Link
              key={label}
              href="#"
              className="text-caption hover:text-[var(--color-aqpi-cream)] transition-colors duration-200"
              style={{ color: 'rgba(245,243,239,0.35)' }}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
