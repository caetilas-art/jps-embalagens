'use client';

import { useState } from 'react';
import { ArrowRight, Check, Gift, Info } from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { Em, SlideTitle, brl } from './Slides';

const planIncludes = [
  'Atualização de fotos e novos lotes em estoque',
  'Ajustes de catálogo (produtos, medidas e textos)',
  'Hospedagem, monitoramento de estabilidade e SSL',
  'Suporte prioritário via WhatsApp',
];

export default function ClosingSlide({
  setupValue,
  monthlyValue,
  installments,
  catoWhatsapp,
}: {
  setupValue: number;
  monthlyValue: number;
  installments: number;
  catoWhatsapp: string;
}) {
  const [withPlan, setWithPlan] = useState(false);

  const summary = withPlan
    ? `Implantação + Plano Mensal · ${brl(setupValue, false)} + ${brl(monthlyValue, false)}/mês`
    : `Somente implantação · ${brl(setupValue, false)}`;

  const message = [
    'Olá, Cato Mídias! Aqui é da JPS Embalagens.',
    'Revisamos a proposta comercial e queremos aprovar:',
    `• Etapa 1 – Implantação da plataforma: ${brl(setupValue)} (à vista ou em até ${installments}x no cartão)`,
    withPlan
      ? `• Etapa 2 – Plano de Gestão, Hospedagem & Atualizações: ${brl(monthlyValue)}/mês (1º mês grátis)`
      : '• Etapa 2 – Plano mensal: não contratado por enquanto',
    'Podemos combinar os próximos passos?',
  ].join('\n');

  const href = `https://wa.me/${catoWhatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <div>
      <SlideTitle>
        Um plano opcional para manter a vitrine <Em>sempre atualizada</Em>.
      </SlideTitle>

      <p className="mt-6 flex max-w-4xl gap-3 rounded-xl bg-white p-4 text-sm leading-relaxed text-slate-700 ring-1 ring-slate-200">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-navy-800" aria-hidden="true" />
        <span>
          A publicação no domínio próprio da JPS (<strong>jpsembalagens.com.br</strong>) já faz parte da Etapa 1.{' '}
          <strong>Não há taxa obrigatória de manutenção.</strong> O plano abaixo é opcional.
        </span>
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-[1.2fr_1fr]">
        <button
          type="button"
          role="checkbox"
          aria-checked={withPlan}
          onClick={() => setWithPlan((v) => !v)}
          className={`group rounded-2xl border-2 p-5 text-left transition sm:p-7 ${
            withPlan
              ? 'border-accent bg-white shadow-card'
              : 'border-dashed border-slate-300 bg-white/60 hover:border-slate-400 hover:bg-white'
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-bold text-accent">Etapa 2 · Opcional</p>
              <p className="mt-1 text-lg font-bold leading-snug text-navy-950 sm:text-xl">
                Gestão, Hospedagem & Atualizações Mensais
              </p>
            </div>
            <span
              className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg border-2 transition ${
                withPlan ? 'border-accent bg-accent text-white' : 'border-slate-300 bg-white text-transparent'
              }`}
              aria-hidden="true"
            >
              <Check className="h-5 w-5" />
            </span>
          </div>

          <p className="mt-4 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="text-4xl font-extrabold tracking-tight text-navy-950">{brl(monthlyValue)}</span>
            <span className="text-sm font-semibold text-slate-500">/ mês</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-1 text-xs font-bold text-green-800">
              <Gift className="h-3.5 w-3.5" aria-hidden="true" />
              1º mês gratuito como bônus
            </span>
          </p>

          <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {planIncludes.map((p) => (
              <li key={p} className="flex gap-2 text-sm text-slate-700">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-wa" aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>

          <p className="mt-5 text-sm font-bold text-navy-800 group-hover:underline">
            {withPlan ? 'Incluído no resumo · clique para remover' : 'Clique para incluir no resumo'}
          </p>
        </button>

        <div className="flex flex-col rounded-2xl bg-navy-950 p-5 text-white sm:p-7">
          <p className="text-xs font-bold text-orange-400">Resumo da sua escolha</p>
          <p className="mt-2 text-xl font-bold leading-snug" aria-live="polite">
            {summary}
          </p>

          <dl className="mt-5 space-y-2 border-t border-white/10 pt-4 text-sm">
            <div className="flex justify-between gap-3">
              <dt className="text-slate-300">Etapa 1 · Implantação</dt>
              <dd className="font-semibold">{brl(setupValue)}</dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-slate-300">Etapa 2 · Plano mensal</dt>
              <dd className="font-semibold">{withPlan ? `${brl(monthlyValue)}/mês` : 'Não incluído'}</dd>
            </div>
            {withPlan && (
              <div className="flex justify-between gap-3 text-green-300">
                <dt>1º mês do plano</dt>
                <dd className="font-semibold">Grátis</dd>
              </div>
            )}
          </dl>

          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-[56px] items-center justify-center gap-2 rounded-xl bg-wa px-5 text-center text-base font-bold text-white shadow-lg shadow-wa/30 transition hover:bg-wa-dark"
          >
            <WhatsAppIcon />
            Aprovar proposta com a Cato Mídias
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </a>
          <p className="mt-3 text-center text-xs text-slate-400">
            Abre o WhatsApp com a opção escolhida já preenchida.
          </p>

          <p className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-xs text-slate-400">
            <span className="h-2 w-2 rounded-full bg-[#FCA001]" aria-hidden="true" />
            Cato Mídias · foto, vídeo e design · Ribeirão Preto – SP
          </p>
        </div>
      </div>
    </div>
  );
}
