import fs from 'node:fs';
import path from 'node:path';
import type { Metadata } from 'next';
import { SITE_URL } from '@/data/company';
import ProposalDeck from '@/components/proposta/ProposalDeck';
import { CoverSlide, ContextSlide, BeforeAfterSlide, StrategySlide, InvestmentSlide } from '@/components/proposta/Slides';
import ClosingSlide from '@/components/proposta/ClosingSlide';

/* =====================================================================
 * VALORES DA PROPOSTA – edite aqui
 * ===================================================================== */

// COLOQUE AQUI O SEU WHATSAPP DA CATO MÍDIAS (só números, com 55 + DDD)
const CATO_WHATSAPP = '5516999999999';

/** Etapa 1 – Implantação (pagamento único, em reais) */
const VALOR_IMPLANTACAO = 2800;
/** Parcelamento máximo no cartão */
const PARCELAS_CARTAO = 6;
/** Etapa 2 – Plano mensal opcional (em reais por mês) */
const VALOR_PLANO_MENSAL = 600;
/** Data exibida na capa */
const DATA_PROPOSTA = 'Dezembro · 2026';

/* ===================================================================== */

export const metadata: Metadata = {
  title: 'Proposta Comercial · JPS Embalagens | Cato Mídias',
  description: 'Proposta de posicionamento digital e plataforma comercial B2B para a JPS Comércio de Embalagens.',
  alternates: { canonical: `${SITE_URL}/proposta` },
  // Documento comercial: não indexar no Google
  robots: { index: false, follow: false },
};

export default function PropostaPage() {
  // Se o print do site antigo for colocado em public/images/antes-site-jps.png, ele é usado no slide 03.
  const hasBeforeScreenshot = fs.existsSync(path.join(process.cwd(), 'public', 'images', 'antes-site-jps.png'));

  const slides = [
    { id: 'capa', label: 'Capa', tone: 'dark' as const, content: <CoverSlide date={DATA_PROPOSTA} /> },
    { id: 'contexto', label: 'Contexto e diagnóstico', tone: 'light' as const, content: <ContextSlide /> },
    {
      id: 'antes-depois',
      label: 'Antes e depois',
      tone: 'ice' as const,
      content: <BeforeAfterSlide hasBeforeScreenshot={hasBeforeScreenshot} />,
    },
    { id: 'diferencial', label: 'Diferencial estratégico', tone: 'dark' as const, content: <StrategySlide /> },
    {
      id: 'investimento',
      label: 'Investimento · Etapa 1',
      tone: 'light' as const,
      content: <InvestmentSlide value={VALOR_IMPLANTACAO} installments={PARCELAS_CARTAO} />,
    },
    {
      id: 'fechamento',
      label: 'Etapa 2 e fechamento',
      tone: 'ice' as const,
      content: (
        <ClosingSlide
          setupValue={VALOR_IMPLANTACAO}
          monthlyValue={VALOR_PLANO_MENSAL}
          installments={PARCELAS_CARTAO}
          catoWhatsapp={CATO_WHATSAPP}
        />
      ),
    },
  ];

  return <ProposalDeck slides={slides} />;
}
