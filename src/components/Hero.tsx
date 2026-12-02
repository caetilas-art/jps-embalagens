'use client';

import { ArrowRight, CheckCircle2, Plus, Truck } from 'lucide-react';
import { sectionImages } from '@/data/company';
import { products } from '@/data/products';
import { useQuote } from '@/context/QuoteContext';
import { defaultWaMessage, waLink } from '@/lib/whatsapp';
import SafeImage from './SafeImage';
import WhatsAppIcon from './WhatsAppIcon';

const highlights = ['Pronta entrega em São Paulo', 'Compramos seu lote usado', 'Pallets com certificado NINF-15'];

export default function Hero() {
  const { addItem } = useQuote();
  const featured = products.filter((p) => p.featured).slice(0, 4);

  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-navy-950 pt-16 lg:pt-20">
      <div className="absolute inset-0 -z-10">
        <SafeImage
          src={sectionImages.hero}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30"
          fallback={<div className="h-full w-full bg-gradient-to-br from-navy-900 to-navy-950" />}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950 via-navy-950/90 to-navy-950/60" />
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="container grid grid-cols-1 items-center gap-10 py-14 sm:py-20 lg:grid-cols-[1.25fr_1fr] lg:gap-14 lg:py-28">
        <div className="min-w-0">
          <p className="inline-flex items-center gap-2 rounded-full border border-accent/40 bg-accent/10 px-3 py-1.5 text-sm font-semibold text-orange-300">
            <Truck className="h-4 w-4" aria-hidden="true" />
            Atacado com atendimento nacional
          </p>
          <h1
            id="hero-title"
            className="mt-5 text-[2rem] font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]"
          >
            Pallets e porta-pallets <span className="text-accent">novos e usados</span>, com pronta entrega.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Há mais de 20 anos a JPS abastece indústrias, centros de distribuição e o varejo com pallets de
            madeira e plástico, estruturas de armazenagem, gaiolas e big bags. Também compramos o seu lote usado.
          </p>

          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm font-medium text-slate-200">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={waLink(defaultWaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg bg-wa px-6 text-base font-bold text-white shadow-lg shadow-wa/30 transition hover:bg-wa-dark"
            >
              <WhatsAppIcon />
              Cotar agora no WhatsApp
            </a>
            <a
              href="#orcamento"
              className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 text-base font-semibold text-white transition hover:bg-white/10"
            >
              Montar meu orçamento
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </div>

        <aside
          aria-label="Destaques do catálogo"
          className="min-w-0 rounded-2xl border border-white/10 bg-white/[0.06] p-5 backdrop-blur-md sm:p-6"
        >
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white">Destaques do catálogo</h2>
            <span className="rounded-md bg-accent px-2 py-0.5 text-xs font-bold text-white">Pronta entrega</span>
          </div>
          <ul className="mt-4 divide-y divide-white/10">
            {featured.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-white">{p.name}</p>
                  <p className="truncate text-xs text-slate-400">{p.specs[0]?.value}</p>
                </div>
                <button
                  type="button"
                  onClick={() => addItem(p.id)}
                  className="inline-flex min-h-[44px] shrink-0 items-center gap-1 rounded-lg bg-white px-3 text-sm font-bold text-navy-950 transition hover:bg-orange-50"
                  aria-label={`Adicionar ${p.name} ao orçamento`}
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  Orçar
                </button>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-slate-400">Adicione itens e envie tudo de uma vez pelo WhatsApp.</p>
        </aside>
      </div>
    </section>
  );
}
