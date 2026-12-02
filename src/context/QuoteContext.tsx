'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { productById } from '@/data/products';
import type { Operation, QuoteItem } from '@/lib/whatsapp';

interface Toast {
  id: number;
  message: string;
}

interface QuoteContextValue {
  items: QuoteItem[];
  operation: Operation;
  setOperation: (op: Operation) => void;
  addItem: (productId: string, quantity?: number, notify?: boolean) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
  totalUnits: number;
  toast: Toast | null;
  dismissToast: () => void;
}

const QuoteContext = createContext<QuoteContextValue | null>(null);
const STORAGE_KEY = 'jps-orcamento-v1';
export const MAX_QTY = 99999;

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [operation, setOperation] = useState<Operation>('compra-novo');
  const [toast, setToast] = useState<Toast | null>(null);
  const hydrated = useRef(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Restaura a lista salva neste navegador (conveniência; falha silenciosa)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { items?: QuoteItem[]; operation?: Operation };
        if (Array.isArray(parsed.items)) {
          setItems(parsed.items.filter((i) => productById(i.productId) && i.quantity > 0));
        }
        if (parsed.operation) setOperation(parsed.operation);
      }
    } catch {
      /* storage indisponível */
    }
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, operation }));
    } catch {
      /* storage indisponível */
    }
  }, [items, operation]);

  const showToast = useCallback((message: string) => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), message });
    toastTimer.current = setTimeout(() => setToast(null), 4500);
  }, []);

  const addItem = useCallback(
    (productId: string, quantity = 10, notify = true) => {
      const product = productById(productId);
      if (!product) return;
      setItems((prev) => {
        const existing = prev.find((i) => i.productId === productId);
        if (existing) {
          return prev.map((i) =>
            i.productId === productId
              ? { ...i, quantity: Math.min(MAX_QTY, i.quantity + quantity) }
              : i,
          );
        }
        return [...prev, { productId, quantity }];
      });
      if (notify) showToast(`${product.name} adicionado ao orçamento`);
    },
    [showToast],
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    const q = Math.max(1, Math.min(MAX_QTY, Math.floor(quantity) || 1));
    setItems((prev) => prev.map((i) => (i.productId === productId ? { ...i, quantity: q } : i)));
  }, []);

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const clear = useCallback(() => setItems([]), []);
  const dismissToast = useCallback(() => setToast(null), []);

  const value = useMemo<QuoteContextValue>(
    () => ({
      items,
      operation,
      setOperation,
      addItem,
      updateQuantity,
      removeItem,
      clear,
      totalUnits: items.reduce((sum, i) => sum + i.quantity, 0),
      toast,
      dismissToast,
    }),
    [items, operation, addItem, updateQuantity, removeItem, clear, toast, dismissToast],
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}

export function useQuote() {
  const ctx = useContext(QuoteContext);
  if (!ctx) throw new Error('useQuote deve ser usado dentro de <QuoteProvider>');
  return ctx;
}
