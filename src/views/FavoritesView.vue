<script setup>
import { RouterLink } from 'vue-router';
import { useFavoritesStore } from '../stores/favorites';
import ProductCard from '../components/ProductCard.vue';

const favorites = useFavoritesStore();
</script>

<template>
  <h1 class="page-title">Избранное</h1>
  <div v-if="favorites.items.length === 0" class="empty">
    <p>Вы ещё не добавили ни одного товара в избранное</p>
    <RouterLink to="/" class="button-primary">Перейти в каталог</RouterLink>
  </div>
  <div v-else class="product-grid">
    <ProductCard v-for="p in favorites.items" :key="p.id" :product="p" />
  </div>
</template>

<style scoped>
.page-title { font-size: 32px; font-weight: 700; margin-bottom: 24px; }
.empty { text-align: center; padding: 80px 0; color: var(--text-secondary); }
.empty .button-primary { display: inline-block; margin-top: 16px; }
.product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; }
</style>