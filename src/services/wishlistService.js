import api from '../api/axios';

const wishlistService = {
  getWishlist: async () => {
    const response = await api.get('/wishlists/my');
    return response.data;
  },
  addToWishlist: async (productId) => {
    const response = await api.post(`/wishlists/add/${productId}`);
    return response.data;
  },
  removeFromWishlist: async (productId) => {
    const response = await api.delete(`/wishlists/remove/${productId}`);
    return response.data;
  },
  clearWishlist: async () => {
    const response = await api.delete('/wishlists/clear');
    return response.data;
  },
};

// Returns only the ids of the products in the wishlist (used for the heart buttons and the Navbar badge)
export const getWishlistIds = async () => {
  const data = await wishlistService.getWishlist();
  const list = Array.isArray(data)
    ? data
    : data?.wishlist?.products || data?.products || data?.items || data?.data?.products || data?.data || [];
  return list.map((x) => x?.product?._id ?? x?.product ?? x?._id ?? x?.id ?? x).filter(Boolean);
};

export const { addToWishlist, removeFromWishlist, clearWishlist } = wishlistService;

export default wishlistService;
