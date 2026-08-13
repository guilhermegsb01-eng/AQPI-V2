'use client';

import { ThemeProvider } from 'next-themes';
import { type ReactNode } from 'react';
import { CustomCursor } from '@/components/CustomCursor';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange={false}
    >
      <CustomCursor />
      {children}
    </ThemeProvider>
  );
}
