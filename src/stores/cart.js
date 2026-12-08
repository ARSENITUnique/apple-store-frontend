import { defineStore } from 'pinia';
import { ref, computed, watch } from 'vue';

const STORAGE_KEY = 'apple-store-cart';

export const useCartStore = defineStore('cart', () => {
  const items = ref(loadFromStorage());

  const totalCount = computed(() => items.value.reduce((s, i) => s + i.quantity, 0));
  const totalPrice = computed(() => items.value.reduce((s, i) => s + i.product.price * i.quantity, 0));

  function addToCart(product) {
    const existing = items.value.find(i => i.product.id === product.id);
    if (existing) existing.quantity++;
    else items.value.push({ product, quantity: 1 });
  }

  function removeFromCart(productId) {
    items.value = items.value.filter(i => i.product.id !== productId);
  }

  function changeQuantity(productId, delta) {
    const item = items.value.find(i => i.product.id === productId);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) removeFromCart(productId);
  }

  function clearCart() { items.value = []; }

  function loadFromStorage() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; } catch { return []; }
  }

  watch(items, val => localStorage.setItem(STORAGE_KEY, JSON.stringify(val)), { deep: true });

  return { items, totalCount, totalPrice, addToCart, removeFromCart, changeQuantity, clearCart };
});