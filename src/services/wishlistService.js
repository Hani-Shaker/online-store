import api from '../api/axios';

const wishlistService = {
  getWishlist: async () => {
    const response = await api.get('/wishlists/my');
    return response.data; 
  },
  removeFromWishlist: async (productId) => {
    const response = await api.delete(`/wishlists/remove/${productId}`);
    return response.data;
  },
  clearWishlist: async () => {
    const response = await api.delete('/wishlists/clear');
    return response.data;
  }
};

// 👇 THIS IS THE LINE THAT WAS MISSING 👇
export default wishlistService; 