import { Award, Globe2, Recycle, ShieldCheck } from 'lucide-react';

const items = [
  { icon: Award, title: '+20 anos', text: 'de experiência no mercado de embalagens' },
  { icon: Recycle, title: 'Novos e usados', text: 'compra, venda e reforma de lotes' },
  { icon: ShieldCheck, title: 'Exportação NINF-15', text: 'pallets com tratamento HT certificado' },
  { icon: Globe2, title: 'Atendimento nacional', text: 'base em São Paulo, atendimento no RJ' },
];

export default function TrustBar() {
  return (
    <section aria-label="Diferenciais da JPS" className="border-b border-slate-200 bg-white">
      <div className="container">
        <ul className="grid grid-cols-1 gap-px bg-slate-200 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-center gap-4 bg-white px-2 py-5 sm:px-5 lg:py-7">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <p className="text-base font-extrabold text-navy-950">{title}</p>
              <p className="text-sm text-slate-600">{text}</p>
            </div>
          </li>
        ))}
        </ul>
      </div>
    </section>
  );
}
