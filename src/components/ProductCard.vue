<script setup>
import { RouterLink } from 'vue-router';
import { useCartStore } from '../stores/cart';
import { useFavoritesStore } from '../stores/favorites';
import { getMainImage, getFinalPrice, hasDiscount } from '../api/products';

const props = defineProps({ product: Object });
const cart = useCartStore();
const favorites = useFavoritesStore();
</script>

<template>
  <article class="card">
    <RouterLink :to="`/product/${product.id}`" class="card-link">
      <div class="card-img-wrap">
        <img :src="getMainImage(product)" :alt="product.name" class="card-img" loading="lazy" />
        <span v-if="hasDiscount(product)" class="discount-badge">Скидка</span>
      </div>
      <h3 class="card-title">{{ product.name }}</h3>
      <p class="card-meta">
        <span v-if="product.color">{{ product.color }}</span>
        <span v-if="product.rating">★ {{ product.rating }}</span>
      </p>
      <p class="card-price">
        <span v-if="hasDiscount(product)" class="price-old">{{ product.price }} ₽</span>
        <span class="price-final">{{ getFinalPrice(product) }} ₽</span>
      </p>
    </RouterLink>
    <div class="card-actions">
      <button class="button-primary card-add" @click="cart.addToCart(product)">В корзину</button>
      <button class="fav-btn" :class="{ active: favorites.isFavorite(product.id) }"
        @click="favorites.toggleFavorite(product)">
        {{ favorites.isFavorite(product.id) ? '★' : '☆' }}
      </button>
    </div>
  </article>
</template>

<style scoped>
.card {
  display: flex; flex-direction: column;
  background: var(--bg); border: 1px solid var(--border);
  border-radius: var(--radius); padding: 20px;
  transition: transform 0.2s, box-shadow 0.2s; position: relative;
}
.card:hover { transform: translateY(-2px); box-shadow: var(--shadow); }
.card-link { display: flex; flex-direction: column; flex: 1; }
.card-img-wrap {
  height: 200px; display: flex; align-items: center; justify-content: center;
  margin-bottom: 16px; background: var(--bg-soft);
  border-radius: 10px; padding: 12px; position: relative;
}
.card-img { max-height: 100%; object-fit: contain; }
.discount-badge {
  position: absolute; top: 8px; right: 8px;
  background: #ff3b30; color: #fff;
  font-size: 11px; font-weight: 600;
  padding: 3px 8px; border-radius: 6px;
}
.card-title { font-size: 15px; font-weight: 500; margin-bottom: 6px; min-height: 42px; }
.card-meta {
  display: flex; gap: 8px; font-size: 12px;
  color: var(--text-secondary); margin-bottom: 8px;
}
.card-price {
  display: flex; align-items: baseline; gap: 8px;
  margin-bottom: 16px;
}
.price-final { font-size: 17px; font-weight: 600; }
.price-old { font-size: 13px; color: var(--text-secondary); text-decoration: line-through; }
.card-actions { display: flex; gap: 8px; }
.card-add { flex: 1; }
.fav-btn {
  width: 40px; height: 40px; border-radius: 50%;
  border: 1px solid var(--border); font-size: 18px;
  color: var(--text-secondary); transition: all 0.2s;
}
.fav-btn:hover { border-color: var(--text); color: var(--text); }
.fav-btn.active { color: #ffb400; border-color: #ffb400; }
</style>