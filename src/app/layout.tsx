import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const manrope = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "AQPI | A Quem Pode Interessar",
    template: "%s | AQPI",
  },
  description: "Troque. Leia. Repita. Conectando leitores a livros que transformam, de forma simples e sustentável.",
  openGraph: {
    title: "AQPI | A Quem Pode Interessar",
    description: "Troque. Leia. Repita. Conectando leitores a livros que transformam.",
    type: "website",
    locale: "pt_BR",
    siteName: "AQPI",
    url: "/",
    images: [
      {
        url: "/images/hero-illustration.png",
        width: 1200,
        height: 630,
        alt: "Mascote da AQPI lendo um livro",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AQPI | A Quem Pode Interessar",
    description: "Troque. Leia. Repita.",
    images: ["/images/hero-illustration.png"],
  },
  alternates: { canonical: "/" },
  metadataBase: new URL("https://aqpi.com.br"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={manrope.variable} suppressHydrationWarning>
      <body className="min-h-dvh flex flex-col font-sans">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
