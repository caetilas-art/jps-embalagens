import { Check, Search, X } from 'lucide-react';
import ProductIllustration from '@/components/ProductIllustration';
import SafeImage from '@/components/SafeImage';

function BrowserFrame({ url, children, tone }: { url: string; children: React.ReactNode; tone: 'old' | 'new' }) {
  return (
    <div className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-card">
      <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-100 px-3 py-2">
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
        </span>
        <span
          className={`min-w-0 flex-1 truncate rounded-md px-2 py-0.5 text-[11px] ${
            tone === 'old' ? 'bg-white text-slate-500' : 'bg-white text-slate-700'
          }`}
        >
          {tone === 'old' ? 'http://' : '🔒 https://'}
          {url}
        </span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">{children}</div>
    </div>
  );
}

function Callout({ ok, children, className }: { ok?: boolean; children: React.ReactNode; className: string }) {
  return (
    <span
      className={`absolute z-10 inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold shadow-lg sm:text-[11px] ${
        ok ? 'bg-wa text-white' : 'bg-red-600 text-white'
      } ${className}`}
    >
      {ok ? <Check className="h-3 w-3" aria-hidden="true" /> : <X className="h-3 w-3" aria-hidden="true" />}
      {children}
    </span>
  );
}

/** Representação ilustrativa do site atual (anos 2000, caixa alta, blocos coloridos) */
function OldSiteIllustration() {
  const menu = ['HOME', 'EMPRESA', 'PALLETS', 'PORTA PALLETS', 'ESTRADOS', 'GAIOLAS', 'BIG BAG', 'CONTATO'];
  return (
    <div className="absolute inset-0 flex flex-col bg-[#FFF8D6] font-serif text-[7px] leading-tight sm:text-[8px]">
      <div className="bg-[#5B2C83] px-2 py-1.5 text-center font-bold uppercase tracking-wide text-[#FFD400] sm:text-[10px]">
        JPS EMBALAGENS - PALLETS - ESTRADOS - PORTA PALLETS
      </div>
      <div className="flex gap-0.5 overflow-hidden bg-[#FF8C00] px-1 py-0.5 text-white">
        {menu.map((m) => (
          <span key={m} className="whitespace-nowrap border-r border-white/50 px-1 font-bold">
            {m}
          </span>
        ))}
      </div>
      <div className="flex flex-1 gap-1.5 p-1.5">
        <div className="w-1/4 space-y-0.5 bg-[#FFD400] p-1 font-bold uppercase text-[#5B2C83]">
          {menu.slice(2).map((m) => (
            <p key={m} className="border-b border-[#FF8C00]/60 pb-0.5">
              » {m}
            </p>
          ))}
        </div>
        <div className="flex-1 space-y-1">
          <p className="font-bold uppercase text-[#C00000]">
            PALLETS PALLETS SP PALLETS USADOS PALLETS NOVOS PALLET PBR PALLETS DE MADEIRA PALLETS SÃO PAULO PALLETS
            BARATOS PALLETS PALLETS PALLETS
          </p>
          <div className="grid grid-cols-3 gap-1">
            {[0, 1, 2].map((i) => (
              <div key={i} className="aspect-square border border-[#5B2C83] bg-[#C9B9DA]" />
            ))}
          </div>
          <p className="uppercase text-slate-700">
            COMPRAMOS E VENDEMOS PALLETS NOVOS E USADOS. LIGUE JÁ: (11) 3975-2306 / (11) 3992-8586. ATENDEMOS TODO O
            BRASIL. PORTA PALLETS PORTA PALLETS PORTA PALLETS.
          </p>
          <div className="space-y-0.5" aria-hidden="true">
            {[90, 100, 70, 95].map((w) => (
              <div key={w} className="h-1 bg-slate-400/60" style={{ width: `${w}%` }} />
            ))}
          </div>
        </div>
      </div>
      <div className="bg-[#5B2C83] py-0.5 text-center uppercase text-white">© JPS EMBALAGENS - TODOS OS DIREITOS RESERVADOS</div>
    </div>
  );
}

export function OldSiteMockup({ hasScreenshot }: { hasScreenshot: boolean }) {
  return (
    <div className="relative">
      <BrowserFrame url="www.jpsembalagens.com.br" tone="old">
        {hasScreenshot ? (
          <SafeImage
            src="/images/antes-site-jps.png"
            alt="Captura de tela do site atual da JPS Embalagens"
            fill
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="object-cover object-top"
            fallback={<OldSiteIllustration />}
          />
        ) : (
          <OldSiteIllustration />
        )}
        <Callout className="left-2 top-[18%]">Tudo em caixa alta</Callout>
        <Callout className="right-2 top-[42%]">Repetição de palavras-chave</Callout>
        <Callout className="bottom-[16%] left-[30%]">Telefone sem botão</Callout>
      </BrowserFrame>

      {/* celular: página encolhida, exige zoom */}
      <div className="absolute -bottom-5 -right-2 w-[22%] min-w-[72px] rotate-3 rounded-[14px] border-[3px] border-slate-800 bg-slate-800 shadow-2xl sm:-right-4">
        <div className="relative aspect-[9/17] overflow-hidden rounded-[10px] bg-[#FFF8D6]">
          <div className="absolute inset-x-0 top-0 origin-top-left scale-[0.32]" style={{ width: '312%' }}>
            <div className="relative aspect-[16/10]">
              <OldSiteIllustration />
            </div>
          </div>
          <span className="absolute inset-x-1 bottom-2 rounded bg-red-600 px-1 py-0.5 text-center text-[8px] font-bold text-white">
            Exige zoom
          </span>
        </div>
      </div>
    </div>
  );
}

export function NewSiteMockup() {
  return (
    <div className="relative">
      <BrowserFrame url="jps.realliving.website" tone="new">
        <div className="absolute inset-0 flex flex-col bg-ice">
          <div className="flex items-center justify-between bg-white px-2.5 py-1.5 shadow-sm">
            <span className="text-[9px] font-extrabold text-navy-950 sm:text-[10px]">
              JPS <span className="text-accent">Embalagens</span>
            </span>
            <span className="hidden gap-2 text-[7px] font-semibold text-slate-500 sm:flex">
              <span>Produtos</span>
              <span>Orçamento</span>
              <span>Vender usados</span>
            </span>
            <span className="rounded bg-wa px-1.5 py-0.5 text-[7px] font-bold text-white">WhatsApp</span>
          </div>
          <div className="flex items-center gap-3 bg-navy-950 px-3 py-3">
            <div className="flex-1 space-y-1">
              <p className="text-[10px] font-extrabold leading-tight text-white sm:text-xs">
                Pallets e porta-pallets <span className="text-accent">novos e usados</span>, com pronta entrega.
              </p>
              <div className="flex gap-1">
                <span className="rounded bg-wa px-1.5 py-0.5 text-[7px] font-bold text-white">Cotar no WhatsApp</span>
                <span className="rounded border border-white/30 px-1.5 py-0.5 text-[7px] font-semibold text-white">
                  Montar orçamento
                </span>
              </div>
            </div>
            <div className="hidden w-[34%] space-y-0.5 rounded bg-white/10 p-1.5 sm:block">
              {[0, 1, 2].map((i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="h-1 w-3/5 rounded bg-white/50" />
                  <span className="rounded-sm bg-white px-1 text-[6px] font-bold text-navy-950">+ Orçar</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-1 px-2.5 pt-2" aria-hidden="true">
            {['Todos', 'Estruturas', 'Madeira', 'Plástico'].map((c, i) => (
              <span
                key={c}
                className={`rounded-full px-1.5 py-0.5 text-[6px] font-semibold sm:text-[7px] ${
                  i === 0 ? 'bg-navy-950 text-white' : 'border border-slate-300 bg-white text-slate-600'
                }`}
              >
                {c}
              </span>
            ))}
          </div>
          <div className="grid grid-cols-4 items-start gap-1.5 p-2.5 pt-1.5">
            {(['rack', 'pallet-wood', 'pallet-plastic', 'cage'] as const).map((v) => (
              <div key={v} className="flex flex-col overflow-hidden rounded-md border border-slate-200 bg-white">
                <ProductIllustration visual={v} label="" className="aspect-[16/10] w-full" />
                <div className="mt-auto space-y-0.5 p-1">
                  <span className="block h-1 w-4/5 rounded bg-slate-300" />
                  <span className="block rounded-sm bg-navy-950 py-0.5 text-center text-[5px] font-bold text-white">
                    + Orçamento
                  </span>
                  <span className="block rounded-sm bg-wa py-0.5 text-center text-[5px] font-bold text-white">WhatsApp</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mx-2.5 mb-2.5 mt-auto flex items-center gap-2 rounded-md bg-navy-950 p-2">
            <span className="text-[7px] font-bold text-orange-300 sm:text-[8px]">Orçamento</span>
            <span className="min-w-0 flex-1 truncate text-[7px] text-white sm:text-[8px]">
              50x Pallet PBR · 10x Gaiola Aramada
            </span>
            <span className="rounded bg-wa px-1.5 py-0.5 text-[6px] font-bold text-white sm:text-[7px]">
              Enviar no WhatsApp
            </span>
          </div>
        </div>
        <Callout ok className="bottom-[14%] right-[26%]">
          Cotador integrado
        </Callout>
        <Callout ok className="right-2 top-[12%]">
          WhatsApp em 1 toque
        </Callout>
        <Callout ok className="left-2 top-[52%]">
          Catálogo filtrável
        </Callout>
      </BrowserFrame>

      <div className="absolute -bottom-5 -right-2 w-[22%] min-w-[72px] -rotate-3 rounded-[14px] border-[3px] border-slate-800 bg-slate-800 shadow-2xl sm:-right-4">
        <div className="relative flex aspect-[9/17] flex-col overflow-hidden rounded-[10px] bg-white">
          <div className="bg-navy-950 p-1.5">
            <span className="block h-1 w-4/5 rounded bg-white/80" />
            <span className="mt-0.5 block h-1 w-3/5 rounded bg-accent" />
            <span className="mt-1 block rounded-sm bg-wa py-0.5 text-center text-[5px] font-bold text-white">WhatsApp</span>
          </div>
          <div className="flex-1 space-y-1 p-1">
            <ProductIllustration visual="pallet-wood" label="" className="w-full rounded-sm" />
            <span className="block h-1 w-4/5 rounded bg-slate-300" />
            <span className="block rounded-sm bg-navy-950 py-0.5 text-center text-[5px] font-bold text-white">
              + Orçamento
            </span>
          </div>
          <span className="absolute bottom-1.5 right-1.5 grid h-4 w-4 place-items-center rounded-full bg-wa text-[6px] font-bold text-white">
            2
          </span>
        </div>
      </div>
    </div>
  );
}

export function SearchMockup() {
  return (
    <div className="overflow-hidden rounded-xl bg-white p-4 text-left text-slate-800 shadow-card">
      <div className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-2 text-sm">
        <Search className="h-4 w-4 text-slate-400" aria-hidden="true" />
        <span className="truncate">porta-pallets em são paulo</span>
      </div>
      <div className="mt-4 space-y-1">
        <p className="truncate text-xs text-slate-500">jpsembalagens.com.br</p>
        <p className="text-base font-semibold leading-snug text-[#1A0DAB]">
          JPS Embalagens | Pallets, Porta-Pallets e Estrados Novos e Usados em SP
        </p>
        <p className="text-sm leading-snug text-slate-600">
          Pallets de madeira PBR, fumigados NINF-15, pallets de plástico, porta-pallets, gaiolas aramadas e big bags com
          pronta entrega em São Paulo…
        </p>
      </div>
      <div className="mt-4 flex items-center gap-3 rounded-lg border border-slate-200 p-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-navy-950 text-xs font-extrabold text-white">
          JPS
        </span>
        <div className="min-w-0 text-sm">
          <p className="font-semibold text-navy-950">JPS Comércio de Embalagens</p>
          <p className="truncate text-xs text-slate-500">Atacadista · Freguesia do Ó, São Paulo – SP</p>
        </div>
      </div>
      <p className="mt-2 text-[11px] text-slate-400">Ilustração de como a página aparece na busca.</p>
    </div>
  );
}
