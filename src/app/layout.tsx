import type { Metadata, Viewport } from "next";
import { siteConfig } from "@/config/site";
import { cormorant, dmSans } from "./fonts";
import { Analytics } from "@/components/layout/Analytics";
import { StructuredData } from "@/components/layout/StructuredData";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { Intro, INTRO_SCRIPT } from "@/components/layout/Intro";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — Saúde bucal e estética dental`,
    template: `%s · ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: ["dentista", "clínica odontológica", "clareamento dental", "implante dentário", "ortodontia", "alinhadores", "estética dental", "São Paulo"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: siteConfig.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Cuidado que acolhe`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Cuidado que acolhe`,
    description: siteConfig.description,
  },
  robots: siteConfig.noIndex ? { index: false, follow: false } : { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#F7F5EF",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${cormorant.variable} ${dmSans.variable}`} suppressHydrationWarning>
      <head>
        {/* Marca que há JavaScript antes da pintura, para as animações de entrada */}
        <script dangerouslySetInnerHTML={{ __html: `document.documentElement.classList.add('js');${INTRO_SCRIPT}` }} />
      </head>
      <body>
        <Intro />
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-verde focus:px-5 focus:py-2.5 focus:text-off"
        >
          Pular para o conteúdo
        </a>
        {children}
        <RevealObserver />
        <StructuredData />
        <Analytics />
      </body>
    </html>
  );
}
