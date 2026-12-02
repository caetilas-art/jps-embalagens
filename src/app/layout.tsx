import type { Metadata, Viewport } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import { SITE_URL } from '@/data/company';
import { buildJsonLd } from '@/lib/jsonld';
import './globals.css';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  display: 'swap',
  variable: '--font-jakarta',
});

const title = 'JPS Embalagens | Pallets, Porta-Pallets e Estrados Novos e Usados em SP';
const description =
  'Pallets de madeira PBR, fumigados NINF-15, pallets de plástico, porta-pallets, gaiolas aramadas e big bags com pronta entrega em São Paulo. Compramos seu lote usado. Orçamento rápido pelo WhatsApp.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  applicationName: 'JPS Embalagens',
  alternates: { canonical: SITE_URL },
  keywords: [
    'pallet PBR',
    'porta-pallets usado',
    'pallet de plástico',
    'pallet fumigado NINF-15',
    'gaiola aramada',
    'big bag',
    'pallets São Paulo',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_URL,
    siteName: 'JPS Embalagens',
    title,
    description,
  },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0F172A',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={jakarta.variable}>
      <body className="overflow-x-hidden font-sans">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-navy-950"
        >
          Pular para o conteúdo
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()).replace(/</g, '\\u003c') }}
        />
      </body>
    </html>
  );
}
