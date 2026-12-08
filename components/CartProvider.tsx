"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { catalog, type CartItemBase } from "@/lib/data";

const STORAGE_KEY = "seduh-senja-cart-v1";
const MAX_QTY = 20;

type StoredLine = { id: string; qty: number };

export type DetailedLine = { item: CartItemBase; qty: number };

type CartContextValue = {
  ready: boolean;
  lines: DetailedLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  addItem: (id: string) => void;
  removeItem: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  openCart: () => void;
  closeCart: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

function sanitizeLines(value: unknown): StoredLine[] {
  if (!Array.isArray(value)) return [];

  return value.flatMap((line) => {
    if (!line || typeof line !== "object") return [];
    const { id, qty } = line as Partial<StoredLine>;
    if (typeof id !== "string" || !catalog[id]) return [];
    const amount = Math.floor(Number(qty));
    if (!Number.isFinite(amount) || amount < 1) return [];
    return [{ id, qty: Math.min(amount, MAX_QTY) }];
  });
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [storedLines, setStoredLines] = useState<StoredLine[]>([]);
  const [ready, setReady] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setStoredLines(sanitizeLines(JSON.parse(raw)));
    } catch {
      // Keranjang lama yang rusak cukup diabaikan.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(storedLines));
    } catch {
      // Mode privat bisa menolak penyimpanan — keranjang tetap jalan di memori.
    }
  }, [storedLines, ready]);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const addItem = useCallback((id: string) => {
    if (!catalog[id]) return;
    setStoredLines((current) => {
      const found = current.find((line) => line.id === id);
      if (found) {
        return current.map((line) =>
          line.id === id
            ? { ...line, qty: Math.min(line.qty + 1, MAX_QTY) }
            : line,
        );
      }
      return [...current, { id, qty: 1 }];
    });
  }, []);

  const removeItem = useCallback((id: string) => {
    setStoredLines((current) => current.filter((line) => line.id !== id));
  }, []);

  const setQty = useCallback((id: string, qty: number) => {
    if (!Number.isFinite(qty)) return;
    if (qty < 1) {
      setStoredLines((current) => current.filter((line) => line.id !== id));
      return;
    }
    setStoredLines((current) =>
      current.map((line) =>
        line.id === id ? { ...line, qty: Math.min(Math.floor(qty), MAX_QTY) } : line,
      ),
    );
  }, []);

  const clear = useCallback(() => setStoredLines([]), []);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const lines = useMemo<DetailedLine[]>(
    () =>
      storedLines.flatMap((line) => {
        const item = catalog[line.id];
        return item ? [{ item, qty: line.qty }] : [];
      }),
    [storedLines],
  );

  const count = useMemo(
    () => lines.reduce((total, line) => total + line.qty, 0),
    [lines],
  );

  const subtotal = useMemo(
    () => lines.reduce((total, line) => total + line.item.price * line.qty, 0),
    [lines],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      ready,
      lines,
      count,
      subtotal,
      isOpen,
      addItem,
      removeItem,
      setQty,
      clear,
      openCart,
      closeCart,
    }),
    [
      ready,
      lines,
      count,
      subtotal,
      isOpen,
      addItem,
      removeItem,
      setQty,
      clear,
      openCart,
      closeCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart harus dipakai di dalam <CartProvider>.");
  }
  return context;
}
