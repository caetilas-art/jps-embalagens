'use client';

import { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import { categories, products, type CategoryId, type Product } from '@/data/products';
import { useQuote } from '@/context/QuoteContext';
import { productWaMessage, waLink } from '@/lib/whatsapp';
import ProductIllustration from './ProductIllustration';
import SafeImage from './SafeImage';
import WhatsAppIcon from './WhatsAppIcon';

type Filter = CategoryId | 'todos';

const normalize = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '');

function ProductCard({ product }: { product: Product }) {
  const { addItem, items } = useQuote();
  const inQuote = items.some((i) => i.productId === product.id);
  const illustration = (
    <ProductIllustration visual={product.visual} dims={product.dims} label={`Ilustração técnica: ${product.name}`} className="h-full w-full" />
  );

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-card transition hover:-translate-y-0.5 hover:border-navy-800/30">
      <div className="relative aspect-[16/10] overflow-hidden bg-ice">
        {product.image ? (
          <SafeImage
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1280px) 25vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-105"
            fallback={illustration}
          />
        ) : (
          illustration
        )}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.conditions.map((c) => (
            <span key={c} className="rounded-md bg-navy-950/85 px-2 py-0.5 text-xs font-semibold text-white">
              {c}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-accent">
          {categories.find((c) => c.id === product.category)?.label}
        </p>
        <h3 className="mt-1 text-lg font-bold leading-snug text-navy-950">{product.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{product.summary}</p>

        <dl className="mt-4 space-y-1.5 border-t border-dashed border-slate-200 pt-4 text-sm">
          {product.specs.map((s) => (
            <div key={s.label} className="flex justify-between gap-3">
              <dt className="shrink-0 text-slate-500">{s.label}</dt>
              <dd className="text-right font-semibold text-slate-800">{s.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-auto grid gap-2 pt-5">
          <button
            type="button"
            onClick={() => addItem(product.id)}
            className={`inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg px-4 text-sm font-bold transition ${
              inQuote
                ? 'border border-navy-800 bg-navy-800/5 text-navy-800 hover:bg-navy-800/10'
                : 'bg-navy-950 text-white hover:bg-navy-800'
            }`}
          >
            {inQuote ? <Check className="h-4 w-4" aria-hidden="true" /> : <Plus className="h-4 w-4" aria-hidden="true" />}
            {inQuote ? 'No orçamento (+10)' : 'Adicionar ao orçamento'}
          </button>
          <a
            href={waLink(productWaMessage(product.name))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-wa px-4 text-sm font-bold text-white transition hover:bg-wa-dark"
            aria-label={`Cotar ${product.name} no WhatsApp`}
          >
            <WhatsAppIcon className="h-4 w-4" />
            Cotar no WhatsApp
          </a>
        </div>
      </div>
    </article>
  );
}

export default function ProductCatalog() {
  const [filter, setFilter] = useState<Filter>('todos');
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    const q = normalize(query.trim());
    return products.filter((p) => {
      if (filter !== 'todos' && p.category !== filter) return false;
      if (!q) return true;
      const haystack = normalize(
        [p.name, p.summary, ...p.specs.map((s) => `${s.label} ${s.value}`), ...p.conditions].join(' '),
      );
      return q.split(/\s+/).every((term) => haystack.includes(term));
    });
  }, [filter, query]);

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: 'todos', label: 'Todos', count: products.length },
    ...categories.map((c) => ({
      id: c.id,
      label: c.label,
      count: products.filter((p) => p.category === c.id).length,
    })),
  ];

  return (
    <section id="produtos" aria-labelledby="produtos-title" className="scroll-mt-20 bg-ice py-16 sm:py-20 lg:py-24">
      <div className="container">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-accent">Catálogo</p>
          <h2 id="produtos-title" className="mt-2 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
            Tudo para armazenar e movimentar a sua carga
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Filtre por categoria, adicione os itens ao orçamento e envie a lista completa pelo WhatsApp.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="group"
            aria-label="Filtrar por categoria"
            className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:px-0"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={`inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition ${
                  filter === f.id
                    ? 'border-navy-950 bg-navy-950 text-white'
                    : 'border-slate-300 bg-white text-slate-700 hover:border-navy-800 hover:text-navy-800'
                }`}
              >
                {f.label}
                <span className={`rounded-full px-1.5 text-xs ${filter === f.id ? 'bg-white/20' : 'bg-slate-100'}`}>
                  {f.count}
                </span>
              </button>
            ))}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <label htmlFor="busca-produto" className="sr-only">
              Buscar produto
            </label>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" aria-hidden="true" />
            <input
              id="busca-produto"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar: PBR, 110x110, gaiola..."
              className="min-h-[48px] w-full rounded-lg border border-slate-300 bg-white pl-11 pr-11 text-base text-slate-900 placeholder:text-slate-400 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/20"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-1 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center text-slate-500 hover:text-slate-800"
                aria-label="Limpar busca"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        <p className="sr-only" aria-live="polite">
          {visible.length} produto(s) encontrado(s)
        </p>

        {visible.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {visible.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="font-semibold text-navy-950">Nenhum produto encontrado para “{query}”.</p>
            <p className="mt-1 text-sm text-slate-600">
              A gente também trabalha sob medida. Fale com um consultor pelo WhatsApp.
            </p>
            <a
              href={waLink(`Olá, JPS Embalagens! Vim pelo site e procuro: ${query}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-wa px-5 font-bold text-white hover:bg-wa-dark"
            >
              <WhatsAppIcon />
              Perguntar no WhatsApp
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
