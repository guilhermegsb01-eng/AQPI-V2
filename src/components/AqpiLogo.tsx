import React from 'react';

type LogoVariant = 'navy' | 'sage' | 'terracotta' | 'gold' | 'charcoal' | 'cream';

interface AqpiLogoProps extends React.SVGProps<SVGSVGElement> {
  variant?: LogoVariant;
}

const colorMap: Record<LogoVariant, string> = {
  navy: 'var(--color-aqpi-navy)',
  sage: 'var(--color-aqpi-sage)',
  terracotta: 'var(--color-aqpi-terracotta)',
  gold: 'var(--color-aqpi-gold)',
  charcoal: 'var(--color-aqpi-charcoal)',
  cream: 'var(--color-aqpi-cream)',
};

export function AqpiLogo({ variant = 'navy', className, ...props }: AqpiLogoProps) {
  const color = colorMap[variant];
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M24 38C24 38 10 38 4 24C4 10 14 4 24 4C34 4 44 10 44 24C44 38 30 38 24 38Z"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M24 4V38"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M14 16C14 16 18 12 24 16C30 20 34 16 34 16"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path d="M20 38L16 46L24 42L32 46L28 38" fill={color} />
    </svg>
  );
}
