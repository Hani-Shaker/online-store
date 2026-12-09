import { fetchAllPages } from '../api/fetchAll';

// Every product, all pages (so categories and counts are always complete)
export const getAllProducts = () => fetchAllPages('/products', 'products');

export const idOf = (p) => p._id || p.id;
export const imageOf = (p) => {
  const i = p.images?.[0] ?? p.image;
  return i?.url || (typeof i === 'string' ? i : '');
};
export const effectivePrice = (p) => Number(p.discountPrice > 0 ? p.discountPrice : p.price) || 0;
export const inStock = (p) => p.inStock !== false && Number(p.stock ?? p.quantity ?? 1) > 0;
export const isFeatured = (p) => Boolean(p.featured || p.isFeatured);
export const ratingOf = (p) => Number(p.averageRating ?? p.rating ?? p.ratings?.average ?? 0) || 0;
export const reviewCountOf = (p) =>
  Number(p.numReviews ?? p.reviewsCount ?? p.ratingsCount ?? p.reviews?.length ?? 0) || 0;

// Categories come from the products the admin adds, nothing is hard-coded
export const categoryKey = (p) => String(p.category?.name ?? p.category ?? '').trim().toLowerCase();
export const categoryLabel = (key) => key.charAt(0).toUpperCase() + key.slice(1);

export const buildCategories = (products) => {
  const counts = new Map();
  products.forEach((p) => {
    const key = categoryKey(p);
    if (key) counts.set(key, (counts.get(key) || 0) + 1);
  });
  return [...counts]
    .map(([key, count]) => ({ key, label: categoryLabel(key), count }))
    .sort((a, b) => b.count - a.count);
};
