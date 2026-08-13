'use client';

import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const dotRef   = useRef<HTMLDivElement>(null);
  const ringRef  = useRef<HTMLDivElement>(null);
  const posRef   = useRef({ x: 0, y: 0 });
  const ringPos  = useRef({ x: 0, y: 0 });
  const [isLink, setIsLink] = useState(false);
  const [isVerminha, setIsVerminha] = useState(false);
  const [visible, setVisible] = useState(false);
  const rafRef = useRef<number>(0);
  const easterEggTimerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Only on desktop, respect reduced motion
    const mq = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    if (!mq.matches) return;

    const onMove = (e: MouseEvent) => {
      posRef.current = { x: e.clientX, y: e.clientY };
      setVisible(true);

      const el = document.elementFromPoint(e.clientX, e.clientY);
      const clickable = el?.closest('a, button, [role="button"], input, select, textarea, label');
      const verminha = el?.closest('img[alt*="verminha" i]');

      setIsLink(!!clickable);

      if (verminha && !isVerminha) {
        setIsVerminha(true);
        if (easterEggTimerRef.current) clearTimeout(easterEggTimerRef.current);
        easterEggTimerRef.current = setTimeout(() => {
          setIsVerminha(false);
        }, 2000);
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      }
    };

    const animate = () => {
      ringPos.current.x += (posRef.current.x - ringPos.current.x) * 0.12;
      ringPos.current.y += (posRef.current.y - ringPos.current.y) * 0.12;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate(${ringPos.current.x}px, ${ringPos.current.y}px)`;
      }
      rafRef.current = requestAnimationFrame(animate);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    document.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    document.addEventListener('mouseenter', onEnter);
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('mouseenter', onEnter);
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <>
      <style>{`
        @media (pointer: fine) and (prefers-reduced-motion: no-preference) {
          *, *::before, *::after { cursor: none !important; }
        }
      `}</style>

      {/* Dot */}
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isVerminha ? 24 : 6,
          height: isVerminha ? 24 : 6,
          borderRadius: '50%',
          background: isVerminha ? 'transparent' : '#D0B088',
          pointerEvents: 'none',
          zIndex: 9999,
          marginLeft: isVerminha ? -12 : -3,
          marginTop: isVerminha ? -12 : -3,
          opacity: visible ? 1 : 0,
          transition: 'opacity 200ms, width 200ms, height 200ms, margin 200ms, background 200ms',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '20px',
        }}
      >
        {isVerminha && '📖'}
      </div>

      {/* Ring */}
      <div
        ref={ringRef}
        aria-hidden="true"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: isLink ? 48 : 20,
          height: isLink ? 48 : 20,
          borderRadius: '50%',
          border: `1.5px solid ${isLink ? '#1D3D5C' : 'rgba(29,61,92,0.4)'}`,
          background: isLink ? '#1D3D5C' : 'transparent',
          pointerEvents: 'none',
          zIndex: 9998,
          marginLeft: isLink ? -24 : -10,
          marginTop:  isLink ? -24 : -10,
          opacity: visible ? (isVerminha ? 0 : 1) : 0,
          transition: 'opacity 200ms, width 250ms cubic-bezier(0.16,1,0.3,1), height 250ms cubic-bezier(0.16,1,0.3,1), margin 250ms cubic-bezier(0.16,1,0.3,1), border-color 200ms, background 200ms',
        }}
      />
    </>
  );
}
