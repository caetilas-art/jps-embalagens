# JPS Embalagens – Landing Page B2B

Landing page da **JPS Comércio de Embalagens Ltda – Pallets e Estrados**, publicada em
**https://jps.realliving.website**.

Stack: Next.js 15 (App Router) · TypeScript · Tailwind CSS · Lucide React.

## Rodar localmente

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # build de produção (inclui lint e checagem de tipos)
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Produtos, especificações e fotos dos cards | `src/data/products.ts` |
| Telefones, endereço, e-mail, marcas, fotos das seções | `src/data/company.ts` |
| Texto da mensagem do WhatsApp | `src/lib/whatsapp.ts` |
| SEO (title, description, OpenGraph) | `src/app/layout.tsx` |
| Schema.org JSON-LD | `src/lib/jsonld.ts` |

### Trocar imagens pelas fotos reais
Salve as fotos em `public/produtos/` (de preferência `.webp`) e, em `src/data/products.ts`, troque
`image: null` por `image: '/produtos/pallet-pbr.webp'`. Quando não há foto, ou se ela não carregar, o card mostra
uma ilustração técnica em SVG, então nenhuma imagem aparece quebrada.

## Deploy (GitHub → Vercel → Hostinger)
1. Na Vercel: **Add New → Project**, importe este repositório (o framework Next.js é detectado sozinho).
2. Em **Settings → Domains**, adicione `jps.realliving.website`.
3. Na Hostinger (DNS de `realliving.website`), crie um registro **CNAME** com nome `jps` apontando para
   `cname.vercel-dns.com` (ou o valor que a Vercel mostrar).
