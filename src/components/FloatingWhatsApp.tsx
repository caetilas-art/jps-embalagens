'use client';

import { useQuote } from '@/context/QuoteContext';
import { buildQuoteMessage, defaultWaMessage, waLink } from '@/lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function FloatingWhatsApp() {
  const { items, operation } = useQuote();
  const count = items.length;
  const href = waLink(count > 0 ? buildQuoteMessage({ operation, items }) : defaultWaMessage);
  const label =
    count > 0
      ? `Enviar orçamento com ${count} ${count === 1 ? 'item' : 'itens'} pelo WhatsApp`
      : 'Falar com a JPS pelo WhatsApp';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-4 right-4 z-40 grid h-16 w-16 place-items-center rounded-full bg-wa text-white shadow-xl shadow-wa/40 transition hover:scale-105 hover:bg-wa-dark focus-visible:outline-offset-4 sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-8 w-8" />
      {count > 0 && (
        <span
          key={count}
          className="absolute -right-1 -top-1 grid h-7 min-w-[28px] animate-pop place-items-center rounded-full border-2 border-white bg-accent px-1.5 text-xs font-bold"
        >
          {count}
        </span>
      )}
    </a>
  );
}
