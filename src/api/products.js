const BASE = '/api';

async function request(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Ошибка запроса: ${res.status}`);
  return res.json();
}

export function fetchProducts() {
  return request(`${BASE}/products`);
}

export function fetchProductById(id) {
  return request(`${BASE}/products/${id}`);
}

/** Берёт первое изображение из массива images (или пустую строку). */
export function getMainImage(product) {
  if (!product || !Array.isArray(product.images) || !product.images.length) return '';
  const img = product.images[0];
  if (img.startsWith('http')) return img;
  if (img.startsWith('/')) return img;
  return `/${img}`;
}

/** Итоговая цена: discount_price, если есть, иначе price. */
export function getFinalPrice(product) {
  if (!product) return 0;
  return product.discount_price != null ? product.discount_price : product.price;
}

/** Есть ли скидка. */
export function hasDiscount(product) {
  return product && product.discount_price != null && product.discount_price < product.price;
}