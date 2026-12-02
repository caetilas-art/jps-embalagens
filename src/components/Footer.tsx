import { Boxes, Mail, MapPin, Phone } from 'lucide-react';
import { company, navLinks } from '@/data/company';
import { categories } from '@/data/products';
import { defaultWaMessage, waLink } from '@/lib/whatsapp';
import WhatsAppIcon from './WhatsAppIcon';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contato" className="scroll-mt-20 bg-navy-950 text-slate-300">
      <div className="container grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:py-16">
        <div className="sm:col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-white text-navy-950">
              <Boxes className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-extrabold text-white">
              JPS <span className="text-accent">Embalagens</span>
            </span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            Compra e venda de pallets, estrados, estruturas de armazenagem, gaiolas e insumos de embalagem para
            indústria, logística e varejo.
          </p>
          <a
            href={waLink(defaultWaMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex min-h-[48px] items-center gap-2 rounded-lg bg-wa px-5 font-bold text-white transition hover:bg-wa-dark"
          >
            <WhatsAppIcon />
            {company.whatsapp.display}
          </a>
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">Contato</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <p className="text-xs font-semibold text-slate-400">São Paulo</p>
              {company.phones.sp.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="flex min-h-[36px] items-center gap-2 hover:text-white">
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {p.display}
                </a>
              ))}
            </li>
            <li>
              <p className="text-xs font-semibold text-slate-400">Rio de Janeiro</p>
              {company.phones.rj.map((p) => (
                <a key={p.tel} href={`tel:${p.tel}`} className="flex min-h-[36px] items-center gap-2 hover:text-white">
                  <Phone className="h-4 w-4 text-accent" aria-hidden="true" />
                  {p.display}
                </a>
              ))}
            </li>
            <li>
              <a href={`mailto:${company.email}`} className="flex min-h-[36px] items-center gap-2 break-all hover:text-white">
                <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                {company.email}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Links do rodapé">
          <h2 className="text-sm font-bold text-white">Navegação</h2>
          <ul className="mt-4 space-y-1 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="flex min-h-[36px] items-center hover:text-white">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <h2 className="mt-6 text-sm font-bold text-white">Categorias</h2>
          <ul className="mt-3 space-y-1 text-sm">
            {categories.map((c) => (
              <li key={c.id}>
                <a href="#produtos" className="flex min-h-[36px] items-center hover:text-white">
                  {c.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-bold text-white">Endereço</h2>
          <address className="mt-4 flex gap-2 text-sm not-italic leading-relaxed">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
            <span>
              {company.address.street}
              <br />
              {company.address.district}
              <br />
              {company.address.city} – {company.address.state}, CEP {company.address.zip}
            </span>
          </address>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container flex flex-col gap-2 py-6 pb-24 text-xs text-slate-400 sm:flex-row sm:justify-between sm:pb-6">
          <p>
            © {year} {company.legalName}. Todos os direitos reservados.
          </p>
          <p>Preços e disponibilidade sob consulta.</p>
        </div>
      </div>
    </footer>
  );
}
