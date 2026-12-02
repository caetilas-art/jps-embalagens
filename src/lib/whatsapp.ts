import { company } from '@/data/company';
import { productById } from '@/data/products';

export type Operation = 'compra-novo' | 'compra-usado' | 'venda';

export const operationLabels: Record<Operation, { button: string; message: string }> = {
  'compra-novo': { button: 'Quero comprar (novo)', message: 'Compra (Novo)' },
  'compra-usado': { button: 'Quero comprar (usado/reformado)', message: 'Compra (Usado/Reformado)' },
  venda: { button: 'Quero vender meu lote usado', message: 'Venda de lote usado para a JPS' },
};

export interface QuoteItem {
  productId: string;
  quantity: number;
}

export function waLink(message: string) {
  return `https://wa.me/${company.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export const defaultWaMessage =
  'Olá, JPS Embalagens! Vim pelo site e gostaria de falar com um consultor.';

export function productWaMessage(productName: string) {
  return `Olá, JPS Embalagens! Vim pelo site e gostaria de uma cotação de: ${productName}. Qual a disponibilidade para pronta entrega?`;
}

export function buildQuoteMessage(params: {
  operation: Operation;
  items: QuoteItem[];
  location?: string;
  contact?: string;
}) {
  const itemsText = params.items
    .map((i) => {
      const p = productById(i.productId);
      return p ? `${i.quantity}x ${p.name}` : null;
    })
    .filter(Boolean)
    .join(' | ');

  const lines = [
    params.operation === 'venda'
      ? 'Olá, JPS Embalagens! Vim pelo site e tenho um lote usado para vender:'
      : 'Olá, JPS Embalagens! Vim pelo site e gostaria de um orçamento:',
    `• Tipo: ${operationLabels[params.operation].message}`,
    `• Itens: ${itemsText || 'A definir com o consultor'}`,
  ];
  if (params.location?.trim()) lines.push(`• Cidade/UF ou CEP: ${params.location.trim()}`);
  if (params.contact?.trim()) lines.push(`• Empresa/Contato: ${params.contact.trim()}`);
  return lines.join('\n');
}
