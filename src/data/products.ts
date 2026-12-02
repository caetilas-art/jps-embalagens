/**
 * Catálogo central da JPS Embalagens.
 * - `image`: URL de foto (Unsplash por enquanto). Para usar foto real, coloque o arquivo em /public/produtos
 *   e troque por '/produtos/nome-do-arquivo.webp'. Se for null (ou a foto falhar), o card mostra a
 *   ilustração técnica em SVG definida em `visual`.
 */

export type CategoryId = 'estruturas' | 'madeira' | 'plastico' | 'insumos';

export type Visual =
  | 'rack'
  | 'drive-in'
  | 'dynamic'
  | 'safety'
  | 'pallet-wood'
  | 'pallet-plastic'
  | 'estrado'
  | 'cage'
  | 'bigbag-rack'
  | 'bigbag'
  | 'supplies';

export type Condition = 'Novo' | 'Usado' | 'Reformado' | 'Sob medida';

export interface Spec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  summary: string;
  specs: Spec[];
  conditions: Condition[];
  unit: string;
  visual: Visual;
  /** Texto de medida exibido na ilustração técnica */
  dims?: string;
  image: string | null;
  featured?: boolean;
}

export const categories: { id: CategoryId; label: string }[] = [
  { id: 'estruturas', label: 'Estruturas de armazenagem' },
  { id: 'madeira', label: 'Pallets de madeira' },
  { id: 'plastico', label: 'Pallets e estrados de plástico' },
  { id: 'insumos', label: 'Gaiolas, contentores e insumos' },
];

const unsplash = (id: string) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=70`;

export const products: Product[] = [
  // 1. Estruturas de armazenagem
  {
    id: 'porta-pallets',
    name: 'Porta-Pallets Convencional',
    category: 'estruturas',
    summary:
      'Estrutura seletiva compatível com Águia, Mecalux, Esmena, Bertolini e Altamira. Longarinas e montantes sob medida.',
    specs: [
      { label: 'Compatibilidade', value: 'Águia, Mecalux, Esmena, Bertolini, Altamira' },
      { label: 'Componentes', value: 'Longarinas e montantes sob medida' },
    ],
    conditions: ['Novo', 'Usado'],
    unit: 'módulos',
    visual: 'rack',
    image: unsplash('1586528116311-ad8dd3c8310d'),
    featured: true,
  },
  {
    id: 'drive-in',
    name: 'Sistema Drive-In / Drive-Thru',
    category: 'estruturas',
    summary: 'Alta densidade para armazenagem blocada de pallets e sacos Big Bag.',
    specs: [
      { label: 'Aplicação', value: 'Armazenagem blocada / alta densidade' },
      { label: 'Ideal para', value: 'Pallets e Big Bags' },
    ],
    conditions: ['Novo', 'Usado'],
    unit: 'posições',
    visual: 'drive-in',
    image: null,
  },
  {
    id: 'push-back-flow-cantilever',
    name: 'Push-Back, Flow Rack e Cantilever',
    category: 'estruturas',
    summary: 'Sistemas dinâmicos para otimizar o picking e armazenar cargas longas.',
    specs: [
      { label: 'Sistemas', value: 'Push-Back, Flow Rack, Cantilever' },
      { label: 'Uso', value: 'Picking dinâmico e cargas longas' },
    ],
    conditions: ['Novo', 'Usado'],
    unit: 'módulos',
    visual: 'dynamic',
    image: null,
  },
  {
    id: 'acessorios-seguranca',
    name: 'Acessórios de Segurança',
    category: 'estruturas',
    summary: 'Protetor de montante, guard rail, pino trava, transversinas e plano H.',
    specs: [
      { label: 'Itens', value: 'Protetor de montante, guard rail, pino trava' },
      { label: 'Complementos', value: 'Transversinas e plano H' },
    ],
    conditions: ['Novo'],
    unit: 'peças',
    visual: 'safety',
    image: null,
  },

  // 2. Pallets de madeira
  {
    id: 'pallet-pbr',
    name: 'Pallet de Madeira PBR (Padrão ABRAS)',
    category: 'madeira',
    summary: 'O pallet padrão do varejo brasileiro, novo ou reformado com carimbo.',
    specs: [
      { label: 'Medidas', value: '100 × 120 × 14,6 cm' },
      { label: 'Carga estática', value: '3.200 kg' },
      { label: 'Carga dinâmica', value: '1.600 kg' },
    ],
    conditions: ['Novo', 'Reformado'],
    unit: 'unidades',
    visual: 'pallet-wood',
    dims: '100 × 120 cm',
    image: null,
    featured: true,
  },
  {
    id: 'pallet-fumigado',
    name: 'Pallet Fumigado para Exportação (NINF-15)',
    category: 'madeira',
    summary:
      'Tratamento a calor (HT) com certificado fitossanitário exigido pela ANVISA e pela aduana. Pinus e eucalipto.',
    specs: [
      { label: 'Tratamento', value: 'HT (térmico) – NINF-15' },
      { label: 'Madeira', value: 'Pinus e eucalipto' },
      { label: 'Documento', value: 'Certificado fitossanitário' },
    ],
    conditions: ['Novo', 'Sob medida'],
    unit: 'unidades',
    visual: 'pallet-wood',
    dims: 'NINF-15 · HT',
    image: null,
    featured: true,
  },
  {
    id: 'europallet',
    name: 'Europallet de Madeira',
    category: 'madeira',
    summary: 'Padrão europeu para cargas de exportação e operações com medida 80 × 120.',
    specs: [
      { label: 'Medidas', value: '80 × 120 × 14,4 cm' },
      { label: 'Carga estática', value: '3.000 kg' },
      { label: 'Carga dinâmica', value: '1.500 kg' },
    ],
    conditions: ['Novo', 'Usado'],
    unit: 'unidades',
    visual: 'pallet-wood',
    dims: '80 × 120 cm',
    image: null,
  },
  {
    id: 'pallet-one-way',
    name: 'Pallet Descartável One-Way e OSB',
    category: 'madeira',
    summary: 'Custo baixo para envio sem retorno. Medidas padrão ou sob encomenda com 5 a 7 réguas.',
    specs: [
      { label: 'Réguas', value: '5 a 7' },
      { label: 'Medidas', value: 'Padrão ou sob encomenda' },
    ],
    conditions: ['Novo', 'Sob medida'],
    unit: 'unidades',
    visual: 'pallet-wood',
    dims: 'Sob medida',
    image: null,
  },

  // 3. Pallets e estrados de plástico
  {
    id: 'pallet-plastico-runner',
    name: 'Pallet de Plástico com Runner Metálico',
    category: 'plastico',
    summary: 'Reforço metálico ideal para porta-pallets e drive-in.',
    specs: [
      { label: 'Medidas', value: '100 × 120 × 15 cm' },
      { label: 'Carga estática', value: '3.200 kg' },
      { label: 'Carga dinâmica', value: '1.600 kg' },
    ],
    conditions: ['Novo', 'Usado'],
    unit: 'unidades',
    visual: 'pallet-plastic',
    dims: '100 × 120 cm',
    image: null,
    featured: true,
  },
  {
    id: 'pallet-plastico-empilhavel',
    name: 'Pallet de Plástico Empilhável (Liso ou Vazado)',
    category: 'plastico',
    summary:
      'Lavável e higiênico (padrão ANVISA). Versão 110 × 110 otimiza o container de 20 pés.',
    specs: [
      { label: 'Medidas', value: '100 × 120 cm e 110 × 110 cm' },
      { label: 'Superfície', value: 'Lisa ou vazada' },
      { label: 'Higiene', value: 'Lavável – padrão ANVISA' },
    ],
    conditions: ['Novo', 'Usado'],
    unit: 'unidades',
    visual: 'pallet-plastic',
    dims: '110 × 110 cm',
    image: null,
  },
  {
    id: 'pallet-plastico-reciclado',
    name: 'Pallet de Plástico Reciclado Ecológico',
    category: 'plastico',
    summary: 'Alta resistência em PP/PEAD reciclado, com ripas substituíveis.',
    specs: [
      { label: 'Material', value: 'PP / PEAD reciclado' },
      { label: 'Carga estática', value: 'Até 4.000 kg' },
      { label: 'Manutenção', value: 'Ripas substituíveis' },
    ],
    conditions: ['Novo'],
    unit: 'unidades',
    visual: 'pallet-plastic',
    dims: 'Até 4.000 kg',
    image: null,
  },
  {
    id: 'estrado-plastico',
    name: 'Estrado de Plástico Modulável',
    category: 'plastico',
    summary: 'Para câmaras frias, indústrias alimentícias, farmacêuticas e vestiários.',
    specs: [
      { label: 'Temperatura', value: 'Até -20 °C' },
      { label: 'Setores', value: 'Alimentício, farmacêutico, vestiários' },
    ],
    conditions: ['Novo'],
    unit: 'peças',
    visual: 'estrado',
    image: null,
  },

  // 4. Gaiolas, contentores e insumos
  {
    id: 'gaiola-aramada',
    name: 'Gaiola Aramada Metálica Desmontável',
    category: 'insumos',
    summary:
      'Rack Tainer / Wire Container em aço galvanizado, empilhável. Ideal para autopeças e varejo.',
    specs: [
      { label: 'Material', value: 'Aço galvanizado' },
      { label: 'Formato', value: 'Desmontável e empilhável' },
      { label: 'Uso', value: 'Autopeças e varejo' },
    ],
    conditions: ['Novo', 'Usado'],
    unit: 'unidades',
    visual: 'cage',
    image: null,
    featured: true,
  },
  {
    id: 'suporte-big-bag',
    name: 'Suporte Metálico para Big Bag e Pneus',
    category: 'insumos',
    summary: 'Estrutura tubular galvanizada e empilhável.',
    specs: [
      { label: 'Material', value: 'Tubo galvanizado' },
      { label: 'Formato', value: 'Empilhável' },
    ],
    conditions: ['Novo', 'Usado'],
    unit: 'unidades',
    visual: 'bigbag-rack',
    image: null,
  },
  {
    id: 'big-bag',
    name: 'Sacos Big Bag de Ráfia',
    category: 'insumos',
    summary: 'Para reciclagem, resíduos industriais, grãos e construção civil.',
    specs: [
      { label: 'Material', value: 'Ráfia de polipropileno' },
      { label: 'Aplicações', value: 'Reciclagem, resíduos, grãos, construção' },
    ],
    conditions: ['Novo', 'Usado'],
    unit: 'unidades',
    visual: 'bigbag',
    image: null,
  },
  {
    id: 'chapatex-stretch',
    name: 'Chapatex, Cantoneiras e Filme Stretch',
    category: 'insumos',
    summary: 'Chapas separadoras de Eucatex, cantoneiras de papelão e bobinas stretch.',
    specs: [
      { label: 'Chapatex', value: 'Eucatex 100 × 120 cm' },
      { label: 'Filme stretch', value: 'Bobinas de 500 mm' },
      { label: 'Cantoneiras', value: 'Papelão' },
    ],
    conditions: ['Novo'],
    unit: 'unidades',
    visual: 'supplies',
    image: null,
  },
];

export const productById = (id: string) => products.find((p) => p.id === id);
