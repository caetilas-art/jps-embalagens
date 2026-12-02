import type { ReactNode } from 'react';
import {
  ArrowRight,
  Calculator,
  Check,
  ExternalLink,
  LayoutGrid,
  MapPin,
  PhoneOff,
  Recycle,
  SearchX,
  ShieldCheck,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import { company } from '@/data/company';
import { buildQuoteMessage } from '@/lib/whatsapp';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { NewSiteMockup, OldSiteMockup, SearchMockup } from './Mockups';

export const brl = (v: number, cents = true) =>
  v.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  });

/** Destaque editorial em itálico laranja */
export function Em({ children }: { children: ReactNode }) {
  return <em className="font-extrabold italic text-accent">{children}</em>;
}

export function SlideTitle({ children, dark }: { children: ReactNode; dark?: boolean }) {
  return (
    <h2
      className={`max-w-4xl text-[1.85rem] font-extrabold leading-[1.1] tracking-tight sm:text-4xl lg:text-[2.75rem] ${
        dark ? 'text-white' : 'text-navy-950'
      }`}
    >
      {children}
    </h2>
  );
}

/* ---------------------------------------------------------------- 01 */
export function CoverSlide({ date }: { date: string }) {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-24 hidden select-none text-[18rem] font-extrabold leading-none tracking-tighter text-white/[0.04] lg:block"
      >
        +20
      </div>

      <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 sm:text-sm">
        <span className="h-2 w-2 rounded-full bg-[#FCA001]" aria-hidden="true" />
        Proposta Comercial Executiva · Cato Mídias
      </p>

      <h1 className="mt-6 max-w-4xl text-[2.1rem] font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-[4rem]">
        Proposta de Posicionamento Digital & <Em>Plataforma Comercial B2B</Em>
      </h1>

      <div className="mt-8 inline-flex flex-col gap-1 border-l-4 border-accent pl-4">
        <span className="text-xs font-semibold text-slate-400">Cliente</span>
        <span className="text-xl font-bold text-white sm:text-2xl">JPS Comércio de Embalagens Ltda</span>
      </div>

      <p className="mt-8 max-w-2xl text-lg italic leading-relaxed text-slate-300 sm:text-xl">
        “Mais de 20 anos de autoridade em Pallets e Estruturas de Armazenagem, agora com uma vitrine digital projetada
        para gerar cotações todos os dias.”
      </p>

      <div className="mt-12 flex flex-col gap-2 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3 sm:text-sm">
        <span>
          Desenvolvido exclusivamente por <strong className="text-white">Cato Mídias</strong>
        </span>
        <span className="hidden text-accent sm:inline" aria-hidden="true">
          ·
        </span>
        <span>Preparado para a Diretoria da JPS Embalagens</span>
        <span className="hidden text-accent sm:inline" aria-hidden="true">
          ·
        </span>
        <span>{date}</span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 02 */
const indicators = [
  {
    big: '+20',
    unit: 'Anos',
    text: 'de atuação e tradição no mercado logístico, na Freguesia do Ó (SP) e com atendimento nacional.',
  },
  {
    big: '100%',
    unit: 'Completo',
    text: 'compra e venda de novos e usados: porta-pallets, PBR, plástico e fumigados NINF-15.',
  },
  {
    big: 'SP & RJ',
    unit: 'Atendimento',
    text: 'comercial ágil para indústrias, centros de distribuição e transportadoras.',
  },
];

const diagnosis = [
  {
    icon: Smartphone,
    title: 'Experiência mobile',
    text: 'O site atual exige zoom no celular e dificulta o clique de compradores em campo.',
  },
  {
    icon: SearchX,
    title: 'Penalização no Google (SEO)',
    text: 'O excesso de listas de palavras-chave repetidas (keyword stuffing) e o texto todo em maiúsculo prejudicam o ranqueamento atual.',
  },
  {
    icon: PhoneOff,
    title: 'Fricção no atendimento',
    text: 'Telefones apenas escritos em texto estático, sem botões de cotação rápida por produto.',
  },
];

export function ContextSlide() {
  return (
    <div>
      <SlideTitle>
        Uma operação sólida que já tem <Em>autoridade</Em>. Falta a vitrine que converta.
      </SlideTitle>

      <ul className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {indicators.map((i) => (
          <li key={i.unit} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-card sm:p-6">
            <p className="flex items-baseline gap-2">
              <span className="text-4xl font-extrabold tracking-tight text-navy-950 sm:text-5xl">{i.big}</span>
              <span className="text-sm font-bold text-accent">{i.unit}</span>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{i.text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-2xl bg-ice p-5 ring-1 ring-slate-200 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-navy-950">Diagnóstico técnico do site atual</h3>
          <span className="rounded-md bg-white px-2 py-1 font-mono text-xs text-slate-500 ring-1 ring-slate-200">
            jpsembalagens.com.br
          </span>
        </div>
        <ul className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
          {diagnosis.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-red-50 text-red-600">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-bold text-navy-950">{title}</p>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 03 */
const pillars = [
  {
    n: '01',
    icon: ShieldCheck,
    title: 'Autoridade Industrial',
    text: 'Design limpo que transmite confiança imediata para compradores B2B e grandes indústrias.',
  },
  {
    n: '02',
    icon: LayoutGrid,
    title: 'Catálogo Inteligente por Categoria',
    text: 'Filtros rápidos entre Estruturas de Armazenagem, Pallets de Madeira, Plástico, Gaiolas e Acessórios.',
  },
  {
    n: '03',
    icon: Calculator,
    title: 'Montador de Orçamento Interativo',
    text: 'O cliente escolhe os produtos, define as quantidades e envia o pedido estruturado direto no WhatsApp comercial.',
  },
  {
    n: '04',
    icon: Recycle,
    title: 'Captação de Lotes Usados',
    text: 'Seção dedicada para empresas que desejam vender porta-pallets e pallets usados para a JPS.',
  },
];

export function BeforeAfterSlide({ hasBeforeScreenshot }: { hasBeforeScreenshot: boolean }) {
  return (
    <div>
      <SlideTitle>
        O que <Em>já foi construído</Em> para a JPS Embalagens.
      </SlideTitle>

      <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
        <figure className="min-w-0">
          <figcaption className="mb-3 flex items-center gap-2 text-sm font-bold text-slate-500">
            <span className="rounded-md bg-red-100 px-2 py-0.5 text-xs text-red-700">Antes</span>
            Site atual · jpsembalagens.com.br
          </figcaption>
          <OldSiteMockup hasScreenshot={hasBeforeScreenshot} />
          {!hasBeforeScreenshot && (
            <p className="mt-7 text-xs text-slate-400">Representação ilustrativa das características do site atual.</p>
          )}
        </figure>
        <figure className="min-w-0">
          <figcaption className="mb-3 flex items-center gap-2 text-sm font-bold text-navy-950">
            <span className="rounded-md bg-green-100 px-2 py-0.5 text-xs text-green-800">Depois</span>
            Nova plataforma JPS · jps.realliving.website
          </figcaption>
          <NewSiteMockup />
        </figure>
      </div>

      <ul className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map(({ n, icon: Icon, title, text }) => (
          <li key={n} className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="flex items-center justify-between">
              <span className="text-xs font-bold tabular-nums text-accent">{n}</span>
              <Icon className="h-5 w-5 text-navy-800" aria-hidden="true" />
            </p>
            <p className="mt-2 font-bold leading-snug text-navy-950">{title}</p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">{text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-navy-950 p-5 sm:flex-row sm:items-center sm:p-6">
        <p className="flex items-center gap-3 text-lg font-bold text-white">
          <Sparkles className="h-5 w-5 text-accent" aria-hidden="true" />
          A prévia já está no ar.
        </p>
        <a
          href="/"
          target="_blank"
          rel="noopener"
          className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-accent px-5 font-bold text-white transition hover:bg-accent-dark sm:w-auto"
        >
          Acessar prévia ao vivo
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 04 */
export function StrategySlide() {
  const demo = buildQuoteMessage({
    operation: 'compra-novo',
    items: [
      { productId: 'pallet-pbr', quantity: 50 },
      { productId: 'gaiola-aramada', quantity: 10 },
    ],
    location: 'São Paulo - SP',
    contact: 'Compras · Indústria ABC',
  });

  return (
    <div>
      <SlideTitle dark>
        Do panfleto estático a uma máquina ativa de <Em>orçamentos</Em>.
      </SlideTitle>

      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
        {/* Recurso 01 */}
        <article className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
          <p className="text-xs font-bold text-orange-400">Recurso 01</p>
          <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">Cotador rápido integrado ao WhatsApp</h3>

          <div className="mt-5 grid grid-cols-1 items-center gap-3 sm:grid-cols-[1fr_auto_1.3fr]">
            <ul className="space-y-2 rounded-xl bg-white p-3 text-sm text-slate-800">
              {[
                ['50x', 'Pallet PBR'],
                ['10x', 'Gaiola Aramada'],
              ].map(([q, n]) => (
                <li key={n} className="flex items-center gap-2">
                  <span className="rounded-md bg-navy-950 px-1.5 py-0.5 text-xs font-bold text-white">{q}</span>
                  {n}
                </li>
              ))}
              <li className="rounded-md bg-wa py-1.5 text-center text-xs font-bold text-white">Enviar pedido</li>
            </ul>
            <ArrowRight className="mx-auto h-6 w-6 rotate-90 text-accent sm:rotate-0" aria-hidden="true" />
            <div className="rounded-xl bg-[#0B141A] p-3">
              <p className="mb-2 flex items-center gap-1.5 text-xs font-semibold text-slate-300">
                <WhatsAppIcon className="h-4 w-4 text-wa" />
                {company.whatsapp.display}
              </p>
              <p className="whitespace-pre-line rounded-lg rounded-tr-none bg-[#005C4B] p-2.5 text-[12px] leading-snug text-white">
                {demo}
              </p>
            </div>
          </div>

          <ol className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
            {['Escolhe os produtos no catálogo', 'Define as quantidades', 'Envia o pedido pronto no WhatsApp'].map(
              (step, i) => (
                <li key={step} className="flex gap-2 rounded-lg bg-white/[0.05] p-3 text-sm text-slate-200">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ),
            )}
          </ol>

          <p className="mt-auto flex gap-2 pt-5 text-sm text-slate-200">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-wa" aria-hidden="true" />
            <span>
              <strong className="text-white">Benefício:</strong> atendimento mais rápido e leads já qualificados com
              produto e quantidade.
            </span>
          </p>
        </article>

        {/* Recurso 02 */}
        <article className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7">
          <p className="text-xs font-bold text-orange-400">Recurso 02</p>
          <h3 className="mt-1 text-xl font-bold text-white sm:text-2xl">SEO técnico & presença local no Google</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            Estrutura semântica moderna com Schema.org para buscas como:
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {['Porta-Pallets em São Paulo', 'Pallet PBR usado', 'Pallet Fumigado NINF-15'].map((k) => (
              <li key={k} className="rounded-full border border-white/15 px-3 py-1 text-xs font-semibold text-slate-200">
                “{k}”
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <SearchMockup />
          </div>
          <p className="mt-auto flex gap-2 pt-5 text-sm text-slate-200">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-wa" aria-hidden="true" />
            <span>
              <strong className="text-white">Benefício:</strong> mais compradores encontrando a JPS organicamente, sem
              depender só de indicação.
            </span>
          </p>
        </article>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 05 */
const included = [
  {
    n: 'i.',
    title: 'Publicação no domínio oficial',
    text: 'jpsembalagens.com.br com certificado de segurança SSL (HTTPS).',
  },
  { n: 'ii.', title: 'Catálogo completo e responsivo', text: 'Adaptado para celular, tablet e computador.' },
  { n: 'iii.', title: 'Montador de Orçamento Interativo', text: 'Integrado ao WhatsApp comercial da empresa.' },
  { n: 'iv.', title: 'Seção de Compra de Usados', text: 'Para captação constante de estoque.' },
  { n: 'v.', title: 'Otimização técnica para o Google (SEO)', text: 'E integração com o Google Maps.' },
  {
    n: 'vi.',
    title: 'Preservação total dos e-mails atuais',
    text: 'jps@jpsembalagens.com.br continua funcionando na migração.',
  },
];

export function InvestmentSlide({ value, installments }: { value: number; installments: number }) {
  return (
    <div>
      <SlideTitle>
        Implantação <Em>completa</Em> da plataforma.
      </SlideTitle>

      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-[1fr_1.25fr]">
        <div className="flex flex-col rounded-2xl bg-navy-950 p-6 text-white sm:p-8">
          <p className="text-sm font-bold text-orange-400">Etapa 1 · Pagamento único</p>
          <p className="mt-3 text-5xl font-extrabold tracking-tight sm:text-6xl">{brl(value)}</p>
          <p className="mt-2 text-sm text-slate-300">
            à vista <span className="text-slate-500">ou</span> parcelado no cartão em até{' '}
            <strong className="text-white">{installments}x</strong>
          </p>

          <div className="mt-6 rounded-xl bg-accent/15 p-4 ring-1 ring-accent/40">
            <p className="flex items-center gap-2 font-bold text-orange-300">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Personalização sob medida antes do lançamento oficial
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Troca pelas fotos reais do estoque da JPS, ajustes de medidas e textos e revisão completa antes de apontar
              o domínio jpsembalagens.com.br.
            </p>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
          <h3 className="text-lg font-bold text-navy-950">O que está incluso</h3>
          <ul className="mt-4 divide-y divide-slate-100">
            {included.map((i) => (
              <li key={i.n} className="flex gap-4 py-3">
                <span className="w-7 shrink-0 font-serif text-base italic text-accent">{i.n}</span>
                <div>
                  <p className="font-bold text-navy-950">{i.title}</p>
                  <p className="text-sm text-slate-600">{i.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
