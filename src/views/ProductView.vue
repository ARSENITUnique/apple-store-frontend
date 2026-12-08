<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { fetchProductById, getMainImage, getFinalPrice, hasDiscount } from '../api/products';
import { useCartStore } from '../stores/cart';
import { useFavoritesStore } from '../stores/favorites';
import LoaderSpinner from '../components/LoaderSpinner.vue';
import TabsBar from '../components/TabsBar.vue';
import ReviewsSection from '../components/ReviewsSection.vue';

const props = defineProps({ id: String });
const router = useRouter();
const cart = useCartStore();
const favorites = useFavoritesStore();

const product = ref(null);
const loading = ref(true);
const error = ref('');
const activeTab = ref('description');

const tabs = computed(() => [
  { key: 'description', label: 'Описание' },
  { key: 'specs', label: 'Характеристики' },
  { key: 'reviews', label: 'Отзывы' }
]);

onMounted(async () => {
  try {
    product.value = await fetchProductById(props.id);
  } catch {
    error.value = 'Товар не найден или бэкенд недоступен.';
  } finally {
    loading.value = false;
  }
});
</script>

<template>
  <div v-if="loading"><LoaderSpinner /></div>
  <div v-else-if="error" class="error">{{ error }}</div>

  <div v-else class="product">
    <button class="back" @click="router.back()">← Назад</button>

    <div class="product-inner">
      <div class="product-image">
        <img :src="getMainImage(product)" :alt="product.name" />
      </div>

      <div class="product-info">
        <h1>{{ product.name }}</h1>
        <p class="vendor" v-if="product.brand">{{ product.brand }}</p>
        <p class="meta">
          <span v-if="product.color">Цвет: {{ product.color }}</span>
          <span v-if="product.rating">★ {{ product.rating }} ({{ product.count_review }} отзывов)</span>
        </p>
        <p class="price">
          <span v-if="hasDiscount(product)" class="price-old">{{ product.price }} ₽</span>
          <span class="price-final">{{ getFinalPrice(product) }} ₽</span>
        </p>

        <div class="product-actions">
          <button class="button-primary" @click="cart.addToCart(product)">В корзину</button>
          <button class="button-ghost" :class="{ active: favorites.isFavorite(product.id) }"
            @click="favorites.toggleFavorite(product)">
            {{ favorites.isFavorite(product.id) ? '★ В избранном' : '☆ В избранное' }}
          </button>
        </div>
      </div>
    </div>

    <TabsBar v-model:active="activeTab" :tabs="tabs" />

    <div v-if="activeTab === 'description'" class="tab-content">
      <p><b>Категория:</b> {{ product.category }}</p>
      <p><b>Производитель:</b> {{ product.brand }}, {{ product.country }}</p>
      <p><b>Гарантия:</b> {{ product.guarantee }} мес.</p>
      <p v-if="!product.is_available" class="not-available">Нет в наличии</p>
    </div>

    <div v-else-if="activeTab === 'specs'" class="tab-content">
      <ul class="specs">
        <li v-for="(c, i) in product.characteristics" :key="i">
          <span>{{ c.characteristic }}</span>
          <b>{{ c.value }} {{ c.unit_type !== 'значение' ? c.unit_type : '' }}</b>
        </li>
      </ul>
    </div>

    <div v-else-if="activeTab === 'reviews'" class="tab-content">
      <ReviewsSection :productId="product.id" />
    </div>
  </div>
</template>

<style scoped>
.back { color: var(--accent); font-size: 15px; margin-bottom: 24px; }
.back:hover { text-decoration: underline; }
.product-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: start; margin-bottom: 32px; }
.product-image {
  background: var(--bg-soft); border-radius: var(--radius);
  padding: 40px; display: flex; align-items: center; justify-content: center; min-height: 400px;
}
.product-image img { max-height: 360px; object-fit: contain; }
.product-info h1 { font-size: 36px; font-weight: 700; letter-spacing: -1px; margin-bottom: 8px; }
.vendor { color: var(--text-secondary); margin-bottom: 8px; }
.meta { display: flex; gap: 16px; font-size: 14px; color: var(--text-secondary); margin-bottom: 16px; }
.price { display: flex; align-items: baseline; gap: 12px; margin-bottom: 24px; }
.price-final { font-size: 28px; font-weight: 600; color: var(--accent); }
.price-old { font-size: 18px; color: var(--text-secondary); text-decoration: line-through; }
.product-actions { display: flex; gap: 12px; flex-wrap: wrap; }
.button-ghost.active { border-color: #ffb400; color: #ffb400; }
.tab-content { font-size: 15px; line-height: 1.8; color: var(--text); }
.tab-content p { margin-bottom: 8px; }
.not-available { color: #d70015; font-weight: 600; }
.specs { list-style: none; display: flex; flex-direction: column; gap: 0; }
.specs li { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--border); }
.error { text-align: center; padding: 80px 0; color: #d70015; }
@media (max-width: 768px) {
  .product-inner { grid-template-columns: 1fr; }
}
</style>