import api from '../api/axios';

export const addToCart = (productId, quantity = 1) => api.post('/carts/items', { productId, quantity });

export const getCart = async () => {
  const { data } = await api.get('/carts');
  const cart = data?.data || data?.cart || data;
  return { ...cart, items: Array.isArray(cart?.items) ? cart.items : [] };
};
export const updateCartItem = (productId, quantity) => api.put(`/carts/items/${productId}`, { quantity });
export const removeCartItem = (productId) => api.delete(`/carts/items/${productId}`);
export const clearCart = () => api.delete('/carts');