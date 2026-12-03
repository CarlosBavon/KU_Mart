import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { cartApi } from '../api/cart';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

// Cart lives on the server. Totals shown are for convenience; checkout recalculates them.
export function CartProvider({ children }) {
  const { isAuthed } = useAuth();
  const [cart, setCart] = useState({ items: [], subtotal: 0 });
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    if (!isAuthed) { setCart({ items: [], subtotal: 0 }); return; }
    try { const r = await cartApi.get(); setCart(r.data); } catch (e) { /* ignore */ }
  }, [isAuthed]);

  useEffect(() => { refresh(); }, [refresh]);

  const run = async (fn) => {
    setBusy(true);
    try { const r = await fn(); if (r?.data?.items) setCart(r.data); else await refresh(); }
    finally { setBusy(false); }
  };

  const value = {
    cart,
    busy,
    count: cart.items.reduce((n, i) => n + i.quantity, 0),
    addItem: (id, q) => run(() => cartApi.add(id, q)),
    updateItem: (id, q) => run(() => cartApi.update(id, q)),
    removeItem: (id) => run(() => cartApi.remove(id)),
    refresh,
  };
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
