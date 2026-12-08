<script setup>
import { RouterLink } from 'vue-router';
</script>

<template>
  <footer class="footer">
    <div class="container footer-inner">
      <div class="footer-col footer-main">
        <p class="footer-logo"> Apple Store</p>
        <p class="footer-text">Официальный реселлер техники Apple в России</p>
      </div>
      <div class="footer-col">
        <h4>Каталог</h4>
        <RouterLink to="/">Все товары</RouterLink>
        <RouterLink to="/favorites">Избранное</RouterLink>
        <RouterLink to="/cart">Корзина</RouterLink>
      </div>
      <div class="footer-col">
        <h4>Помощь</h4>
        <a href="#">Доставка</a>
        <a href="#">Оплата</a>
        <a href="#">Гарантия</a>
      </div>
      <div class="footer-col">
        <h4>Контакты</h4>
        <a href="tel:+78000000000">8 (800) 000-00-00</a>
        <a href="mailto:info@apple-store.ru">info@apple-store.ru</a>
      </div>
    </div>
    <div class="footer-bottom"><p>© 2025 Apple Store. Все права защищены.</p></div>
  </footer>
</template>

<style scoped>
.footer { margin-top: 80px; background: #f5f5f7; border-top: 1px solid var(--border); }
.footer-inner {
  display: grid; grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 40px; padding-top: 48px; padding-bottom: 48px;
}
.footer-col { display: flex; flex-direction: column; gap: 10px; }
.footer-logo { font-size: 20px; font-weight: 600; letter-spacing: -0.5px; }
.footer-text { color: var(--text-secondary); font-size: 14px; line-height: 1.6; }
.footer-col h4 { font-size: 14px; font-weight: 600; margin-bottom: 4px; }
.footer-col a { color: var(--text-secondary); font-size: 14px; transition: color 0.2s; }
.footer-col a:hover { color: var(--text); }
.footer-bottom { border-top: 1px solid var(--border); padding: 20px 24px; text-align: center; color: var(--text-secondary); font-size: 13px; }
@media (max-width: 768px) { .footer-inner { grid-template-columns: 1fr 1fr; } }
</style>