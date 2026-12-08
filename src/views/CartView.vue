<script setup>
import { RouterLink } from 'vue-router';
import { useCartStore } from '../stores/cart';
import { getMainImage } from '../api/products';

const cart = useCartStore();
</script>

<template>
  <h1 class="page-title">Корзина</h1>
  <div v-if="cart.items.length === 0" class="empty">
    <p>Ваша корзина пуста</p>
    <RouterLink to="/" class="button-primary">Перейти в каталог</RouterLink>
  </div>
  <div v-else class="cart-layout">
    <ul class="cart-list">
      <li v-for="item in cart.items" :key="item.product.id" class="cart-item">
        <img :src="getMainImage(item.product)" :alt="item.product.name" />
        <div class="item-info">
          <RouterLink :to="`/product/${item.product.id}`" class="item-name">{{ item.product.name }}</RouterLink>
          <p class="item-price">{{ item.product.price }} ₽</p>
        </div>
        <div class="qty">
          <button @click="cart.changeQuantity(item.product.id, -1)">−</button>
          <span>{{ item.quantity }}</span>
          <button @click="cart.changeQuantity(item.product.id, 1)">+</button>
        </div>
        <p class="item-total">{{ item.product.price * item.quantity }} ₽</p>
        <button class="remove" @click="cart.removeFromCart(item.product.id)">×</button>
      </li>
    </ul>
    <aside class="summary">
      <h2>Итого</h2>
      <p class="summary-row"><span>Товаров:</span><b>{{ cart.totalCount }}</b></p>
      <p class="summary-row"><span>Сумма:</span><b>{{ cart.totalPrice }} ₽</b></p>
      <button class="button-primary" style="width: 100%; margin-top: 16px;">Оформить заказ</button>
      <button class="button-ghost" style="width: 100%; margin-top: 8px;" @click="cart.clearCart()">Очистить корзину</button>
    </aside>
  </div>
</template>

<style scoped>
.page-title { font-size: 32px; font-weight: 700; margin-bottom: 24px; }
.empty { text-align: center; padding: 80px 0; color: var(--text-secondary); }
.empty .button-primary { display: inline-block; margin-top: 16px; }
.cart-layout { display: grid; grid-template-columns: 1fr 320px; gap: 32px; }
.cart-list { list-style: none; display: flex; flex-direction: column; gap: 12px; }
.cart-item {
  display: grid; grid-template-columns: 80px 1fr auto auto auto;
  align-items: center; gap: 16px;
  background: var(--bg-soft); padding: 16px; border-radius: 12px;
}
.cart-item img { width: 80px; height: 80px; object-fit: contain; background: #fff; border-radius: 8px; padding: 4px; }
.item-name { font-weight: 500; display: block; margin-bottom: 4px; }
.item-name:hover { color: var(--accent); }
.item-price { color: var(--text-secondary); font-size: 14px; }
.qty { display: flex; align-items: center; gap: 8px; background: #fff; border-radius: 999px; padding: 4px 8px; }
.qty button { width: 26px; height: 26px; border-radius: 50%; background: var(--bg-soft); font-size: 16px; font-weight: 600; }
.qty button:hover { background: var(--accent); color: #fff; }
.item-total { font-weight: 600; min-width: 100px; text-align: right; }
.remove { font-size: 22px; color: var(--text-secondary); }
.remove:hover { color: #d70015; }
.summary { background: var(--bg-soft); padding: 24px; border-radius: var(--radius); height: fit-content; position: sticky; top: 92px; }
.summary h2 { font-size: 20px; margin-bottom: 16px; }
.summary-row { display: flex; justify-content: space-between; padding: 8px 0; font-size: 15px; border-bottom: 1px solid var(--border); }
@media (max-width: 768px) { .cart-layout { grid-template-columns: 1fr; } }
</style>