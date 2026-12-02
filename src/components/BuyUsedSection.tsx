'use client';

import { BadgeDollarSign, Camera, Truck, Warehouse } from 'lucide-react';
import { sectionImages } from '@/data/company';
import { useQuote } from '@/context/QuoteContext';
import { waLink } from '@/lib/whatsapp';
import SafeImage from './SafeImage';
import WhatsAppIcon from './WhatsAppIcon';

const steps = [
  { icon: Camera, title: 'Envie fotos e quantidades', text: 'Pelo WhatsApp, com o tipo de material e a cidade.' },
  { icon: BadgeDollarSign, title: 'Receba a proposta', text: 'Avaliação rápida e pagamento combinado na hora.' },
  { icon: Truck, title: 'A gente retira', text: 'Coleta organizada no seu endereço, sem dor de cabeça.' },
];

const accepted = ['Pallets PBR e de madeira', 'Pallets de plástico', 'Porta-pallets e drive-in', 'Gaiolas aramadas', 'Big bags', 'Suportes metálicos'];

const sellMessage =
  'Olá, JPS Embalagens! Vim pelo site e tenho um lote de pallets/estruturas usados para vender. Posso enviar fotos?';

export default function BuyUsedSection() {
  const { setOperation } = useQuote();

  return (
    <section id="vender" aria-labelledby="vender-title" className="scroll-mt-20 bg-white py-16 sm:py-20 lg:py-24">
      <div className="container grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative order-last aspect-[4/3] overflow-hidden rounded-2xl bg-navy-950 lg:order-first">
          <SafeImage
            src={sectionImages.buyUsed}
            alt="Estrutura porta-pallets em armazém"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
            fallback={
              <div className="grid h-full w-full place-items-center bg-gradient-to-br from-navy-800 to-navy-950">
                <Warehouse className="h-24 w-24 text-white/30" aria-hidden="true" />
              </div>
            }
          />
          <div className="absolute inset-x-4 bottom-4 rounded-xl bg-white/95 p-4 shadow-card backdrop-blur sm:inset-x-6 sm:bottom-6">
            <p className="text-sm font-bold text-navy-950">Compramos lotes de qualquer tamanho</p>
            <p className="text-sm text-slate-600">Desmontagem de estruturas e retirada no local.</p>
          </div>
        </div>

        <div>
          <p className="text-sm font-bold text-accent">Venda para a JPS</p>
          <h2 id="vender-title" className="mt-2 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            Tem pallets ou porta-pallets parados? A gente compra.
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Transforme o material usado que ocupa espaço no seu galpão em caixa. Avaliamos lotes de empresas de todo
            o estado de São Paulo e do Rio de Janeiro.
          </p>

          <ol className="mt-8 space-y-5">
            {steps.map(({ icon: Icon, title, text }, i) => (
              <li key={title} className="flex gap-4">
                <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-950 text-white">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                  <span className="absolute -right-1.5 -top-1.5 grid h-5 w-5 place-items-center rounded-full bg-accent text-[11px] font-bold">
                    {i + 1}
                  </span>
                </span>
                <div>
                  <p className="font-bold text-navy-950">{title}</p>
                  <p className="text-sm text-slate-600">{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Materiais que compramos">
            {accepted.map((a) => (
              <li key={a} className="rounded-full border border-slate-200 bg-ice px-3 py-1.5 text-sm font-medium text-slate-700">
                {a}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink(sellMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-wa px-6 font-bold text-white transition hover:bg-wa-dark"
            >
              <WhatsAppIcon />
              Quero vender meu lote
            </a>
            <a
              href="#orcamento"
              onClick={() => setOperation('venda')}
              className="inline-flex min-h-[52px] items-center justify-center rounded-lg border border-slate-300 px-6 font-semibold text-navy-950 transition hover:border-navy-800"
            >
              Listar itens no cotador
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
