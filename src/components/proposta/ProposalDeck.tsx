'use client';

import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowLeft, ArrowRight, Printer } from 'lucide-react';

export type SlideTone = 'dark' | 'light' | 'ice';

export interface DeckSlide {
  id: string;
  label: string;
  tone: SlideTone;
  content: ReactNode;
}

const toneClass: Record<SlideTone, string> = {
  dark: 'bg-navy-950 text-white',
  light: 'bg-white text-slate-800',
  ice: 'bg-ice text-slate-800',
};

export default function ProposalDeck({ slides }: { slides: DeckSlide[] }) {
  const [current, setCurrent] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  const total = slides.length;

  // Scroll com "encaixe" de slide no desktop (somente nesta página)
  useEffect(() => {
    document.documentElement.classList.add('deck-snap');
    return () => document.documentElement.classList.remove('deck-snap');
  }, []);

  // Descobre qual slide está no centro da tela
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setCurrent(Number((e.target as HTMLElement).dataset.index));
        });
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );
    refs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const goTo = useCallback(
    (index: number) => {
      const i = Math.max(0, Math.min(total - 1, index));
      refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setCurrent(i);
    },
    [total],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goTo(current + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goTo(current - 1);
      } else if (e.key === 'Home') {
        e.preventDefault();
        goTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        goTo(total - 1);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current, goTo, total]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <>
      <header className="no-print fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="px-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3">
          <div className="min-w-0 leading-tight">
            <p className="truncate text-sm font-extrabold text-navy-950 sm:text-base">
              JPS Embalagens <span className="text-accent">·</span>{' '}
              <span className="font-semibold text-slate-600">Proposta Comercial</span>
            </p>
            <p className="flex items-center gap-1.5 text-xs text-slate-500">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FCA001]" aria-hidden="true" />
              Desenvolvido por <strong className="font-bold text-slate-700">Cato Mídias</strong>
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <p className="hidden text-sm font-semibold tabular-nums text-slate-500 sm:block" aria-live="polite">
              <span className="text-navy-950">{current + 1}</span> / {total}
            </p>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 px-3 text-sm font-bold text-navy-950 transition hover:border-navy-800 hover:bg-ice sm:px-4"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Baixar / Salvar em PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>
          </div>
        </div>
        </div>
        <div className="h-1 bg-slate-100" aria-hidden="true">
          <div
            className="h-full bg-accent transition-[width] duration-500"
            style={{ width: `${((current + 1) / total) * 100}%` }}
          />
        </div>
      </header>

      <main id="conteudo" className="deck pt-[68px]">
        {slides.map((s, i) => (
          <section
            key={s.id}
            id={s.id}
            data-index={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            aria-label={`Slide ${i + 1} de ${total}: ${s.label}`}
            className={`slide relative flex snap-start flex-col justify-center overflow-hidden px-4 pb-28 pt-14 sm:px-6 lg:min-h-[calc(100svh-68px)] lg:px-8 lg:pb-24 lg:pt-12 ${toneClass[s.tone]}`}
          >
            <div className="print-zoom mx-auto w-full max-w-7xl">
              <p
                className={`mb-6 flex items-center gap-3 text-xs font-bold tabular-nums ${
                  s.tone === 'dark' ? 'text-orange-400' : 'text-accent'
                }`}
              >
                <span>{pad(i + 1)}</span>
                <span className={`h-px w-8 ${s.tone === 'dark' ? 'bg-white/25' : 'bg-slate-300'}`} aria-hidden="true" />
                <span className={s.tone === 'dark' ? 'text-slate-400' : 'text-slate-500'}>{s.label}</span>
              </p>
              {s.content}
            </div>
          </section>
        ))}
      </main>

      <nav
        aria-label="Navegação entre slides"
        className="no-print fixed inset-x-0 bottom-4 z-50 flex justify-center px-4"
      >
        <div className="flex items-center gap-1 rounded-full bg-navy-950/95 p-1.5 text-white shadow-2xl ring-1 ring-white/10 backdrop-blur">
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            disabled={current === 0}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-sm font-semibold transition hover:bg-white/10 disabled:opacity-35 disabled:hover:bg-transparent"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Anterior</span>
            <span className="sr-only sm:hidden">Anterior</span>
          </button>

          <ol className="flex items-center gap-1 px-1">
            {slides.map((s, i) => (
              <li key={s.id}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={`Ir para o slide ${i + 1}: ${s.label}`}
                  aria-current={current === i ? 'step' : undefined}
                  className="grid h-11 w-6 place-items-center"
                >
                  <span
                    className={`block h-2 rounded-full transition-all ${
                      current === i ? 'w-5 bg-accent' : 'w-2 bg-white/35 hover:bg-white/70'
                    }`}
                  />
                </button>
              </li>
            ))}
          </ol>

          <span className="px-1 text-xs font-semibold tabular-nums text-slate-300 sm:hidden">
            {current + 1} / {total}
          </span>

          <button
            type="button"
            onClick={() => goTo(current + 1)}
            disabled={current === total - 1}
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-accent px-4 text-sm font-bold transition hover:bg-accent-dark disabled:bg-white/10 disabled:opacity-50"
          >
            <span className="hidden sm:inline">Próximo</span>
            <span className="sr-only sm:hidden">Próximo</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </nav>
    </>
  );
}
