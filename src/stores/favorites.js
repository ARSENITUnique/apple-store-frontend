import { defineStore } from 'pinia';
import { ref, computed, watch } from 'vue';

const STORAGE_KEY = 'apple-store-favorites';

export const useFavoritesStore = defineStore('favorites', () => {
  const items = ref(loadFromStorage());
  const count = computed(() => items.value.length);

  function toggleFavorite(product) {
    const index = items.value.findIndex(p => p.id === product.id);
    if (index === -1) items.value.push(product);
    else items.value.splice(index, 1);
  }

  function isFavorite(productId) {
    return items.value.some(p => p.id === productId);
  }

  function loadFromStorage() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
  }

  watch(items, val => localStorage.setItem(STORAGE_KEY, JSON.stringify(val)), { deep: true });

  return { items, count, toggleFavorite, isFavorite };
});