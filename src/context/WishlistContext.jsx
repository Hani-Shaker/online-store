import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { useAuth } from './AuthContext';
import { addToWishlist, getWishlistIds, removeFromWishlist } from '../services/wishlistService';

// Safe defaults, so a component never crashes if the provider is missing
const WishlistContext = createContext({
  ids: new Set(),
  count: 0,
  has: () => false,
  toggle: async () => {},
  refresh: async () => {},
});
export const useWishlist = () => useContext(WishlistContext);

// count: use it for the badge on the Navbar heart icon
export function WishlistProvider({ children }) {
  const { token } = useAuth();
  const [ids, setIds] = useState(new Set());

  const refresh = useCallback(async () => {
    if (!localStorage.getItem('token')) { setIds(new Set()); return; }
    try { setIds(new Set(await getWishlistIds())); } catch { setIds(new Set()); }
  }, []);
  useEffect(() => { refresh(); }, [token, refresh]);

  const toggle = async (id) => {
    const has = ids.has(id);
    setIds((prev) => { const next = new Set(prev); if (has) next.delete(id); else next.add(id); return next; });
    try {
      if (has) await removeFromWishlist(id); else await addToWishlist(id);
    } catch (err) {
      await refresh();
      throw err;
    }
  };

  return (
    <WishlistContext.Provider value={{ ids, count: ids.size, has: (id) => ids.has(id), toggle, refresh }}>
      {children}
    </WishlistContext.Provider>
  );
}
