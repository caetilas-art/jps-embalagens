import { Clock, MapPin, Navigation } from 'lucide-react';
import { company, sectionImages } from '@/data/company';
import { products } from '@/data/products';
import SafeImage from './SafeImage';

const stats = [
  { value: '+20', label: 'anos de mercado' },
  { value: String(products.length), label: 'linhas de produtos' },
  { value: 'SP e RJ', label: 'atendimento local' },
];

export default function AboutAndLocation() {
  return (
    <section id="sobre" aria-labelledby="sobre-title" className="scroll-mt-20 bg-ice py-16 sm:py-20 lg:py-24">
      <div className="container">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-bold text-accent">Sobre a JPS</p>
            <h2 id="sobre-title" className="mt-2 text-3xl font-extrabold tracking-tight text-navy-950 sm:text-4xl">
              Estrutura de atacado na Freguesia do Ó, em São Paulo
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600 sm:text-lg">
              A JPS Comércio de Embalagens trabalha com pallets, estrados e estruturas de armazenagem novas e usadas.
              Do pallet PBR para o varejo ao pallet fumigado NINF-15 para exportação, a gente entrega o que a sua
              operação precisa, com estoque para pronta entrega e produção sob medida.
            </p>

            <dl className="mt-8 grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="flex flex-col-reverse rounded-xl border border-slate-200 bg-white p-4 text-center">
                  <dt className="text-xs text-slate-500 sm:text-sm">{s.label}</dt>
                  <dd className="text-xl font-extrabold text-navy-800 sm:text-2xl">{s.value}</dd>
                </div>
              ))}
            </dl>

            <h3 className="mt-10 text-base font-bold text-navy-950">Peças e estruturas compatíveis com</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {company.brands.map((b) => (
                <li
                  key={b}
                  className="rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold tracking-wide text-slate-700"
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative hidden aspect-[4/3] overflow-hidden rounded-2xl bg-navy-950 sm:block lg:aspect-auto">
            <SafeImage
              src={sectionImages.about}
              alt="Armazém com empilhadeira movimentando pallets"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
              fallback={<div className="h-full w-full bg-gradient-to-br from-navy-800 to-navy-950" />}
            />
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white lg:grid-cols-[1fr_1.6fr]">
          <div className="p-6 sm:p-8">
            <h3 className="text-xl font-bold text-navy-950">Como chegar</h3>
            <address className="mt-4 space-y-4 not-italic text-slate-700">
              <p className="flex gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <span>
                  {company.address.street}
                  <br />
                  {company.address.district} – {company.address.city} – {company.address.state}
                  <br />
                  CEP {company.address.zip}
                </span>
              </p>
              <p className="flex gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
                <span>Atendimento comercial em dias úteis. Confirme o horário de retirada pelo WhatsApp.</span>
              </p>
            </address>
            <a
              href={company.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-lg border border-slate-300 px-5 font-semibold text-navy-950 transition hover:border-navy-800"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              Abrir no Google Maps
            </a>
          </div>
          <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:aspect-auto lg:min-h-[360px]">
            <iframe
              src={company.mapsEmbed}
              title="Mapa: JPS Embalagens na Rua João Delgado, 97 – Freguesia do Ó, São Paulo"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
