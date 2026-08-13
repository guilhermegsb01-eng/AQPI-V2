import Image from 'next/image';
import Link from 'next/link';

interface EmptyStateProps {
  title: string;
  description: string;
  actionLabel?: string;
  actionHref?: string;
}

export function EmptyState({ title, description, actionLabel, actionHref }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="relative w-48 h-48 mb-6 mix-blend-darken brightness-[1.05] contrast-[1.1]">
        <Image 
          src="/images/verminha-404.png" 
          alt="Mascote AQPI 404" 
          fill 
          className="object-contain"
        />
      </div>
      <h3 className="text-2xl font-bold text-[var(--color-aqpi-navy)] mb-2">{title}</h3>
      <p className="text-[var(--color-aqpi-charcoal)] max-w-md mb-8">{description}</p>
      {actionLabel && actionHref && (
        <Link href={actionHref} className="btn-primary">
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
