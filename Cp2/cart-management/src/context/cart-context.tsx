/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

import { simulateCartRequest } from "@/lib/fake-api";
import type { CartItem, Product } from "@/types/cart";

type CartContextValue = {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  addToCart: (product: Product) => Promise<void>;
  removeFromCart: (productId: number) => Promise<void>;
  updateQuantity: (productId: number, nextQuantity: number) => Promise<void>;
  isAdding: (productId: number) => boolean;
  isRemoving: (productId: number) => boolean;
  isUpdating: (productId: number) => boolean;
};

const CartContext = createContext<CartContextValue | null>(null);

function upsertItem(items: CartItem[], product: Product) {
  const existing = items.find((item) => item.id === product.id);

  if (!existing) {
    return [...items, { ...product, quantity: 1 }];
  }

  return items.map((item) =>
    item.id === product.id
      ? { ...item, quantity: Math.min(item.quantity + 1, item.stock) }
      : item,
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([
    {
      id: 2,
      name: "Nimbus Tote",
      category: "Bag",
      description: "Tote bag canvas premium dengan kompartemen laptop 14 inci.",
      price: 349000,
      stock: 8,
      quantity: 1,
      colorClass: "from-cyan-300 via-sky-200 to-slate-50",
    },
  ]);
  const [pendingAddIds, setPendingAddIds] = useState<number[]>([]);
  const [pendingRemoveIds, setPendingRemoveIds] = useState<number[]>([]);
  const [pendingUpdateIds, setPendingUpdateIds] = useState<number[]>([]);

  const addToCart = async (product: Product) => {
    setPendingAddIds((current) => [...new Set([...current, product.id])]);

    try {
      await simulateCartRequest();
      setItems((current) => upsertItem(current, product));
    } finally {
      setPendingAddIds((current) => current.filter((id) => id !== product.id));
    }
  };

  const removeFromCart = async (productId: number) => {
    setPendingRemoveIds((current) => [...new Set([...current, productId])]);

    try {
      await simulateCartRequest();
      setItems((current) => current.filter((item) => item.id !== productId));
    } finally {
      setPendingRemoveIds((current) => current.filter((id) => id !== productId));
    }
  };

  const updateQuantity = async (productId: number, nextQuantity: number) => {
    const snapshot = items;

    setPendingUpdateIds((current) => [...new Set([...current, productId])]);
    setItems((current) =>
      current
        .map((item) =>
          item.id === productId
            ? {
                ...item,
                quantity: Math.max(1, Math.min(nextQuantity, item.stock)),
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );

    try {
      await simulateCartRequest();
    } catch {
      setItems(snapshot);
    } finally {
      setPendingUpdateIds((current) => current.filter((id) => id !== productId));
    }
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const value: CartContextValue = {
    items,
    totalItems,
    subtotal,
    addToCart,
    removeFromCart,
    updateQuantity,
    isAdding: (productId) => pendingAddIds.includes(productId),
    isRemoving: (productId) => pendingRemoveIds.includes(productId),
    isUpdating: (productId) => pendingUpdateIds.includes(productId),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
