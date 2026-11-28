import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api from '../api/axios';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

// Starter version: itemCount + refreshCart(). Call refreshCart() after any cart change.
export function CartProvider({ children }) {
  const { token } = useAuth();
  const [itemCount, setItemCount] = useState(0);

  const refreshCart = useCallback(async () => {
    if (!localStorage.getItem('token')) { setItemCount(0); return; }
    try {
      const { data } = await api.get('/carts');
      const items = data?.items || data?.cart?.items || data?.data?.items || [];
      setItemCount(items.reduce((sum, i) => sum + Number(i.quantity ?? 1), 0));
    } catch {
      setItemCount(0);
    }
  }, []);

  useEffect(() => { refreshCart(); }, [token, refreshCart]);

  return <CartContext.Provider value={{ itemCount, refreshCart }}>{children}</CartContext.Provider>;
}
