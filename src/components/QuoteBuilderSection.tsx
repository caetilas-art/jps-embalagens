'use client';

import { useState } from 'react';
import { ClipboardList, Info, PackagePlus, Trash2 } from 'lucide-react';
import { categories, productById, products } from '@/data/products';
import { useQuote } from '@/context/QuoteContext';
import { buildQuoteMessage, operationLabels, waLink, type Operation } from '@/lib/whatsapp';
import QuantityStepper from './QuantityStepper';
import WhatsAppIcon from './WhatsAppIcon';

const quickQty = [10, 50, 100, 500];
const operations = Object.keys(operationLabels) as Operation[];

const inputClass =
  'min-h-[48px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-400 focus:border-navy-800 focus:outline-none focus:ring-2 focus:ring-navy-800/20';

export default function QuoteBuilderSection() {
  const { items, operation, setOperation, addItem, updateQuantity, removeItem, clear, totalUnits } = useQuote();
  const [selected, setSelected] = useState(products[0].id);
  const [qty, setQty] = useState(10);
  const [location, setLocation] = useState('');
  const [contact, setContact] = useState('');

  const message = buildQuoteMessage({ operation, items, location, contact });
  const canSend = items.length > 0;

  return (
    <section
      id="orcamento"
      aria-labelledby="orcamento-title"
      className="scroll-mt-20 bg-navy-950 py-16 sm:py-20 lg:py-24"
    >
      <div className="container">
        <div className="max-w-2xl">
          <p className="inline-flex items-center gap-2 text-sm font-bold text-orange-400">
            <ClipboardList className="h-4 w-4" aria-hidden="true" />
            Cotador rápido
          </p>
          <h2 id="orcamento-title" className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Monte seu pedido em segundos
          </h2>
          <p className="mt-3 text-base text-slate-300 sm:text-lg">
            Escolha a operação, adicione os itens e as quantidades. A gente responde pelo WhatsApp com preço e prazo.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr]">
          {/* Painel de configuração */}
          <div className="min-w-0 rounded-2xl bg-white p-5 shadow-2xl sm:p-7">
            <fieldset>
              <legend className="text-sm font-bold text-navy-950">1. O que você precisa?</legend>
              <div className="mt-3 grid gap-2 sm:grid-cols-3">
                {operations.map((op) => (
                  <button
                    key={op}
                    type="button"
                    onClick={() => setOperation(op)}
                    aria-pressed={operation === op}
                    className={`min-h-[52px] rounded-lg border-2 px-3 py-2 text-sm font-bold leading-tight transition ${
                      operation === op
                        ? op === 'venda'
                          ? 'border-accent bg-accent-soft text-accent-dark'
                          : 'border-navy-800 bg-navy-800 text-white'
                        : 'border-slate-200 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {operationLabels[op].button}
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-7">
              <legend className="text-sm font-bold text-navy-950">2. Produto e quantidade</legend>
              <div className="mt-3 grid gap-3 md:grid-cols-[1fr_auto]">
                <div>
                  <label htmlFor="cotador-produto" className="sr-only">
                    Produto
                  </label>
                  <select
                    id="cotador-produto"
                    value={selected}
                    onChange={(e) => setSelected(e.target.value)}
                    className={`${inputClass} pr-8`}
                  >
                    {categories.map((c) => (
                      <optgroup key={c.id} label={c.label}>
                        {products
                          .filter((p) => p.category === c.id)
                          .map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.name}
                            </option>
                          ))}
                      </optgroup>
                    ))}
                  </select>
                </div>
                <div className="md:w-44">
                  <QuantityStepper id="cotador-qtd" label="quantidade" value={qty} onChange={setQty} />
                </div>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold text-slate-500">Atalhos:</span>
                {quickQty.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setQty(q)}
                    aria-pressed={qty === q}
                    className={`min-h-[44px] min-w-[52px] rounded-md border px-3 text-sm font-semibold transition ${
                      qty === q ? 'border-navy-800 bg-navy-800/5 text-navy-800' : 'border-slate-200 text-slate-600 hover:border-slate-400'
                    }`}
                  >
                    {q}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => addItem(selected, qty)}
                className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-navy-950 px-5 font-bold text-white transition hover:bg-navy-800 sm:w-auto"
              >
                <PackagePlus className="h-5 w-5" aria-hidden="true" />
                Adicionar à lista
              </button>
            </fieldset>

            <fieldset className="mt-7">
              <legend className="text-sm font-bold text-navy-950">
                3. Seus dados <span className="font-normal text-slate-500">(opcional)</span>
              </legend>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="cotador-local" className="mb-1 block text-sm font-medium text-slate-700">
                    Cidade/UF ou CEP
                  </label>
                  <input
                    id="cotador-local"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Ex.: São Paulo - SP"
                    autoComplete="address-level2"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="cotador-contato" className="mb-1 block text-sm font-medium text-slate-700">
                    Nome / Empresa
                  </label>
                  <input
                    id="cotador-contato"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Ex.: Ana – Logística ABC"
                    autoComplete="organization"
                    className={inputClass}
                  />
                </div>
              </div>
            </fieldset>
          </div>

          {/* Resumo */}
          <aside
            aria-labelledby="resumo-title"
            className="flex min-w-0 flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-7 lg:sticky lg:top-24 lg:self-start"
          >
            <div className="flex items-center justify-between gap-3">
              <h3 id="resumo-title" className="text-lg font-bold text-white">
                Resumo do pedido
              </h3>
              {items.length > 0 && (
                <button
                  type="button"
                  onClick={clear}
                  className="min-h-[44px] rounded-md px-2 text-sm font-semibold text-slate-400 hover:text-white"
                >
                  Limpar
                </button>
              )}
            </div>
            <p className="mt-1 text-sm text-slate-400">
              Operação: <span className="font-semibold text-orange-300">{operationLabels[operation].message}</span>
            </p>

            <div aria-live="polite" className="mt-5 flex-1">
              {items.length === 0 ? (
                <div className="rounded-xl border border-dashed border-white/20 p-6 text-center text-sm text-slate-400">
                  Nenhum item ainda. Adicione produtos pelo cotador ou direto do catálogo.
                </div>
              ) : (
                <ul className="space-y-3">
                  {items.map((i) => {
                    const p = productById(i.productId);
                    if (!p) return null;
                    return (
                      <li key={i.productId} className="rounded-xl bg-white/[0.06] p-3">
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-sm font-semibold leading-snug text-white">{p.name}</p>
                          <button
                            type="button"
                            onClick={() => removeItem(i.productId)}
                            className="-m-2 grid h-11 w-11 shrink-0 place-items-center text-slate-400 hover:text-red-400"
                            aria-label={`Remover ${p.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                        <div className="mt-2 flex items-center justify-between gap-3">
                          <div className="w-40">
                            <QuantityStepper
                              id={`qtd-${i.productId}`}
                              label={`quantidade de ${p.name}`}
                              value={i.quantity}
                              onChange={(v) => updateQuantity(i.productId, v)}
                              size="sm"
                            />
                          </div>
                          <span className="text-xs text-slate-400">{p.unit}</span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-sm">
              <span className="text-slate-300">
                {items.length} {items.length === 1 ? 'item' : 'itens'}
              </span>
              <span className="font-bold text-white">{totalUnits.toLocaleString('pt-BR')} unidades no total</span>
            </div>

            <p className="mt-4 flex gap-2 rounded-lg bg-accent/10 p-3 text-sm text-orange-200">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              Cotação personalizada com condições especiais para atacado e pronta entrega.
            </p>

            {canSend ? (
              <a
                href={waLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex min-h-[56px] items-center justify-center gap-2 rounded-lg bg-wa px-5 text-center text-base font-bold text-white shadow-lg shadow-wa/30 transition hover:bg-wa-dark"
              >
                <WhatsAppIcon />
                Enviar pedido de orçamento no WhatsApp
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="mt-4 inline-flex min-h-[56px] cursor-not-allowed items-center justify-center gap-2 rounded-lg bg-wa/40 px-5 text-base font-bold text-white/80"
              >
                <WhatsAppIcon />
                Adicione um item para enviar
              </button>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
