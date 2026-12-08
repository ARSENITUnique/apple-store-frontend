<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { fetchProducts } from '../api/products';
import ProductCard from '../components/ProductCard.vue';
import FiltersPanel from '../components/FiltersPanel.vue';
import PaginationBar from '../components/PaginationBar.vue';
import LoaderSpinner from '../components/LoaderSpinner.vue';

const products = ref([]);
const loading = ref(true);
const error = ref('');

const search = ref('');
const selectedCategories = ref([]);
const sortBy = ref('default');
const minPrice = ref('');
const maxPrice = ref('');

const currentPage = ref(1);
const PER_PAGE = 8;

onMounted(async () => {
  try {
    products.value = await fetchProducts();
  } catch {
    error.value = 'Не удалось загрузить товары. Проверьте, что бэкенд запущен на порту 1452.';
  } finally {
    loading.value = false;
  }
});

const categories = computed(() => {
  const set = new Set();
  products.value.forEach(p => {
    if (p.category) set.add(p.category);
  });
  return [...set];
});

const filtered = computed(() => {
  let result = products.value;

  if (search.value.trim()) {
    const q = search.value.toLowerCase();
    result = result.filter(p => p.name.toLowerCase().includes(q));
  }

if (selectedCategories.value.length) {
  result = result.filter(p => selectedCategories.value.includes(p.category));
}

  const min = Number(minPrice.value);
  const max = Number(maxPrice.value);
  if (minPrice.value !== '' && !Number.isNaN(min)) result = result.filter(p => p.price >= min);
  if (maxPrice.value !== '' && !Number.isNaN(max)) result = result.filter(p => p.price <= max);

  if (sortBy.value === 'price-asc') result = [...result].sort((a, b) => a.price - b.price);
  else if (sortBy.value === 'price-desc') result = [...result].sort((a, b) => b.price - a.price);
  else if (sortBy.value === 'name') result = [...result].sort((a, b) => a.name.localeCompare(b.name));

  return result;
});

const totalPages = computed(() => Math.max(1, Math.ceil(filtered.value.length / PER_PAGE)));
const paginated = computed(() => {
  const start = (currentPage.value - 1) * PER_PAGE;
  return filtered.value.slice(start, start + PER_PAGE);
});

// Сброс на первую страницу при смене фильтров
watch([search, selectedCategories, sortBy, minPrice, maxPrice], () => {
  currentPage.value = 1;
});
</script>

<template>
  <section class="hero">
    <h1>Apple Store</h1>
    <p>Техника Apple с доставкой по России</p>
  </section>

  <div v-if="loading"><LoaderSpinner /></div>
  <div v-else-if="error" class="error">{{ error }}</div>

  <div v-else class="layout">
    <FiltersPanel
      v-model:search="search"
      v-model:selectedCategories="selectedCategories"
      v-model:sortBy="sortBy"
      v-model:minPrice="minPrice"
      v-model:maxPrice="maxPrice"
      :categories="categories"
    />

    <div class="content">
      <p class="results-count">Найдено товаров: {{ filtered.length }}</p>

      <div v-if="filtered.length === 0" class="empty">
        Ничего не найдено. Попробуйте изменить фильтры.
      </div>

      <template v-else>
        <div class="product-grid">
          <ProductCard v-for="p in paginated" :key="p.id" :product="p" />
        </div>
        <PaginationBar
          v-if="totalPages > 1"
          :currentPage="currentPage"
          :totalPages="totalPages"
          @update:currentPage="currentPage = $event"
        />
      </template>
    </div>
  </div>
</template>

<style scoped>
.hero { text-align: center; padding: 32px 0 40px; }
.hero h1 { font-size: 48px; font-weight: 700; letter-spacing: -1.5px; margin-bottom: 8px; }
.hero p { color: var(--text-secondary); font-size: 18px; }
.layout { display: grid; grid-template-columns: 260px 1fr; gap: 32px; }
.results-count { font-size: 14px; color: var(--text-secondary); margin-bottom: 16px; }
.product-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; }
.empty, .error { text-align: center; padding: 60px 0; color: var(--text-secondary); }
.error { color: #d70015; }
@media (max-width: 768px) {
  .layout { grid-template-columns: 1fr; }
  .hero h1 { font-size: 32px; }
}
</style>