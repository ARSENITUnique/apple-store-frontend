<script setup>
import { RouterLink } from 'vue-router';
import { useCartStore } from '../stores/cart';
import { useFavoritesStore } from '../stores/favorites';

const cart = useCartStore();
const favorites = useFavoritesStore();
</script>

<template>
  <header class="header">
    <div class="container header-inner">
      <RouterLink to="/" class="logo">
        <span class="logo-icon"></span>
        <span class="logo-text">Apple Store</span>
      </RouterLink>
      <nav class="nav">
        <RouterLink to="/" class="nav-link">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
          Каталог
        </RouterLink>
        <RouterLink to="/favorites" class="nav-link">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>
          Избранное
          <span v-if="favorites.count" class="badge">{{ favorites.count }}</span>
        </RouterLink>
        <RouterLink to="/cart" class="nav-link">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>
          Корзина
          <span v-if="cart.totalCount" class="badge">{{ cart.totalCount }}</span>
        </RouterLink>
      </nav>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: rgba(255, 255, 255, 0.85);
  backdrop-filter: saturate(180%) blur(20px);
  border-bottom: 1px solid var(--border);
  position: sticky; top: 0; z-index: 100;
}
.header-inner { display: flex; align-items: center; justify-content: space-between; height: 60px; }
.logo { display: flex; align-items: center; gap: 8px; font-size: 20px; font-weight: 600; letter-spacing: -0.5px; }
.logo-icon {
  display: inline-block; width: 22px; height: 22px;
  background: var(--accent);
  border-radius: 50% 50% 50% 4px;
  transform: rotate(-8deg);
}
.nav { display: flex; gap: 24px; }
.nav-link {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 14px; color: var(--text-secondary);
  transition: color 0.2s; position: relative;
}
.nav-link:hover, .nav-link.router-link-active { color: var(--text); }
.icon { width: 16px; height: 16px; }
.badge {
  display: inline-flex; align-items: center; justify-content: center;
  min-width: 18px; height: 18px; padding: 0 5px;
  background: var(--accent); color: #fff; border-radius: 9px;
  font-size: 11px; font-weight: 600;
}
</style>