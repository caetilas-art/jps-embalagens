'use client';

import { useEffect, useState } from 'react';
import { Menu, X, Boxes } from 'lucide-react';
import { navLinks } from '@/data/company';
import { defaultWaMessage, waLink } from '@/lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'bg-white/95 shadow-card backdrop-blur' : 'bg-white/80 backdrop-blur'
      }`}
    >
      <nav aria-label="Navegação principal" className="container flex h-16 items-center justify-between gap-4 lg:h-20">
        <a href="#inicio" className="flex min-h-[44px] items-center gap-2.5" aria-label="JPS Embalagens – início">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-navy-950 text-white">
            <Boxes className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-lg font-extrabold tracking-tight text-navy-950">
              JPS <span className="text-accent">Embalagens</span>
            </span>
            <span className="block text-[11px] font-medium text-slate-500">Pallets e Estrados</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-ice hover:text-navy-800"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={waLink(defaultWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden min-h-[44px] items-center gap-2 rounded-lg bg-wa px-4 text-sm font-bold text-white transition hover:bg-wa-dark sm:inline-flex"
          >
            <WhatsAppIcon className="h-5 w-5" />
            Falar no WhatsApp
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="grid h-11 w-11 place-items-center rounded-lg text-navy-950 hover:bg-ice lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <div
        id="menu-mobile"
        className={`grid overflow-hidden border-t border-slate-100 bg-white transition-[grid-template-rows] duration-300 lg:hidden ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr] border-transparent'
        }`}
      >
        <div className="min-h-0">
          <ul className="container flex flex-col py-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className="flex min-h-[48px] items-center rounded-md px-2 text-base font-semibold text-slate-800 hover:bg-ice"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href={waLink(defaultWaMessage)}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={open ? 0 : -1}
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-wa px-4 font-bold text-white hover:bg-wa-dark"
              >
                <WhatsAppIcon />
                Falar no WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
    </header>
  );
}
