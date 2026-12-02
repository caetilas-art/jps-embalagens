export const SITE_URL = 'https://jps.realliving.website';

export const company = {
  name: 'JPS Comércio de Embalagens Ltda',
  tagline: 'Pallets e Estrados',
  legalName: 'JPS Comércio de Embalagens Ltda - Pallets e Estrados',
  address: {
    street: 'Rua João Delgado, 97',
    district: 'Freguesia do Ó',
    city: 'São Paulo',
    state: 'SP',
    zip: '02737-010',
    full: 'Rua João Delgado, 97 - Freguesia do Ó - São Paulo - SP, CEP 02737-010',
  },
  // Coordenadas aproximadas da Freguesia do Ó (ajuste com o pin exato do Google Maps, se necessário)
  geo: { latitude: -23.4977, longitude: -46.6968 },
  whatsapp: {
    display: '(11) 96473-7117',
    number: '5511964737117',
  },
  phones: {
    sp: [
      { display: '(11) 3975-2306', tel: '+551139752306' },
      { display: '(11) 3992-8586', tel: '+551139928586' },
    ],
    rj: [{ display: '(21) 3942-3313', tel: '+552139423313' }],
  },
  email: 'jps@jpsembalagens.com.br',
  brands: ['Águia', 'Mecalux', 'Esmena', 'Bertolini', 'Altamira'],
  mapsEmbed:
    'https://www.google.com/maps?q=Rua+Jo%C3%A3o+Delgado,+97+-+Freguesia+do+%C3%93,+S%C3%A3o+Paulo+-+SP,+02737-010&output=embed',
  mapsLink:
    'https://www.google.com/maps/search/?api=1&query=Rua+Jo%C3%A3o+Delgado+97+Freguesia+do+%C3%93+S%C3%A3o+Paulo+SP',
} as const;

export const navLinks = [
  { href: '#produtos', label: 'Produtos' },
  { href: '#orcamento', label: 'Orçamento' },
  { href: '#vender', label: 'Vender usados' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#contato', label: 'Contato' },
] as const;

/** Imagens de seção (Unsplash). Troque pelas fotos reais da JPS quando estiverem disponíveis. */
export const sectionImages = {
  hero: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1600&q=75',
  about: 'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1400&q=75',
  buyUsed: 'https://images.unsplash.com/photo-1587293852726-70cdb56c2866?auto=format&fit=crop&w=1400&q=75',
} as const;
