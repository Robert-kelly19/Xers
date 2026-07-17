'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type CartItem = {
  id: number;
  slug: string;
  name: string;
  image: string;
  price: number;
  size: string;
  color: string;
  quantity: number;
};

type CartContextValue = {
  cartItems: CartItem[];
  cartCount: number;
  cartTotal: number;
  isDrawerOpen: boolean;
  addToCart: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  updateQuantity: (id: number, size: string, color: string, quantity: number) => void;
  removeItem: (id: number, size: string, color: string) => void;
  removeProduct: (id: number) => void;
  hasProduct: (id: number) => boolean;
  openDrawer: () => void;
  closeDrawer: () => void;
  clearCart: () => void;
};

const CartContext = createContext<CartContextValue | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem('kwata-cart');
    if (stored) {
      try {
        setCartItems(JSON.parse(stored));
      } catch {
        window.localStorage.removeItem('kwata-cart');
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem('kwata-cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
    setCartItems((current) => {
      const existing = current.find(
        (entry) => entry.id === item.id && entry.size === item.size && entry.color === item.color
      );

      if (existing) {
        return current.map((entry) =>
          entry.id === item.id && entry.size === item.size && entry.color === item.color
            ? { ...entry, quantity: entry.quantity + (item.quantity ?? 1) }
            : entry
        );
      }

      return [...current, { ...item, quantity: item.quantity ?? 1 }];
    });
    setIsDrawerOpen(true);
  };

  const updateQuantity = (id: number, size: string, color: string, quantity: number) => {
    setCartItems((current) =>
      current
        .map((item) =>
          item.id === id && item.size === size && item.color === color
            ? { ...item, quantity: Math.max(0, quantity) }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id: number, size: string, color: string) => {
    setCartItems((current) =>
      current.filter((item) => !(item.id === id && item.size === size && item.color === color))
    );
  };

  const removeProduct = (id: number) => {
    setCartItems((current) => current.filter((item) => item.id !== id));
  };

  const hasProduct = (id: number) => cartItems.some((item) => item.id === id);

  const clearCart = () => setCartItems([]);

  const cartCount = useMemo(() => cartItems.reduce((total, item) => total + item.quantity, 0), [cartItems]);
  const cartTotal = useMemo(() => cartItems.reduce((total, item) => total + item.price * item.quantity, 0), [cartItems]);

  const value = useMemo(
    () => ({
      cartItems,
      cartCount,
      cartTotal,
      isDrawerOpen,
      addToCart,
      updateQuantity,
      removeItem,
      removeProduct,
      hasProduct,
      openDrawer: () => setIsDrawerOpen(true),
      closeDrawer: () => setIsDrawerOpen(false),
      clearCart,
    }),
    [cartItems, cartCount, cartTotal, isDrawerOpen]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
