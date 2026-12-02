'use client';

import { CheckCircle2, X } from 'lucide-react';
import { useQuote } from '@/context/QuoteContext';

export default function QuoteToast() {
  const { toast, dismissToast, items } = useQuote();

  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 sm:bottom-8 sm:justify-start sm:px-6">
      {toast && (
        <div
          key={toast.id}
          role="status"
          className="pointer-events-auto flex w-full max-w-md animate-toast-in items-center gap-3 rounded-xl bg-navy-950 p-3 pl-4 text-white shadow-2xl ring-1 ring-white/10"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-green-400" aria-hidden="true" />
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold leading-snug">{toast.message}</p>
            <p className="text-xs text-slate-400">
              {items.length} {items.length === 1 ? 'item' : 'itens'} no orçamento
            </p>
          </div>
          <a
            href="#orcamento"
            onClick={dismissToast}
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg bg-accent px-3 text-sm font-bold text-white hover:bg-accent-dark"
          >
            Fechar pedido
          </a>
          <button
            type="button"
            onClick={dismissToast}
            className="grid h-11 w-9 shrink-0 place-items-center text-slate-400 hover:text-white"
            aria-label="Fechar aviso"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </div>
  );
}
