import api from '../api/axios';

export const addToCart = (productId, quantity = 1) => api.post('/carts/items', { productId, quantity });
