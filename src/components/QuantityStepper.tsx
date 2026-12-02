'use client';

import { Minus, Plus } from 'lucide-react';
import { MAX_QTY } from '@/context/QuoteContext';

export default function QuantityStepper({
  value,
  onChange,
  id,
  label,
  size = 'md',
}: {
  value: number;
  onChange: (v: number) => void;
  id: string;
  label: string;
  size?: 'sm' | 'md';
}) {
  const h = size === 'sm' ? 'h-11' : 'h-12';
  const set = (v: number) => onChange(Math.max(1, Math.min(MAX_QTY, Math.floor(v) || 1)));
  const step = value >= 100 ? 50 : 10;

  return (
    <div className={`flex ${h} items-stretch overflow-hidden rounded-lg border border-slate-300 bg-white`}>
      <button
        type="button"
        onClick={() => set(value - step)}
        disabled={value <= 1}
        className="grid w-11 place-items-center text-navy-950 transition hover:bg-ice disabled:opacity-40"
        aria-label={`Diminuir ${label} em ${step}`}
      >
        <Minus className="h-4 w-4" />
      </button>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type="number"
        inputMode="numeric"
        min={1}
        max={MAX_QTY}
        value={value}
        onChange={(e) => set(Number(e.target.value))}
        className="w-16 min-w-0 flex-1 border-x border-slate-200 text-center text-base font-bold text-navy-950 [appearance:textfield] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-navy-800/30 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
      />
      <button
        type="button"
        onClick={() => set(value + step)}
        className="grid w-11 place-items-center text-navy-950 transition hover:bg-ice"
        aria-label={`Aumentar ${label} em ${step}`}
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}
