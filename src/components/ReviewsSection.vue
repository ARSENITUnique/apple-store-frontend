<script setup>
import { ref, computed, watch } from 'vue';

const props = defineProps({
  productId: { type: [String, Number], required: true }
});

const STORAGE_KEY = 'apple-store-reviews';

const defaultReviews = [
  { id: 1, author: 'Анна К.', rating: 5, date: '12.11.2024', text: 'Отличный товар, быстрая доставка. Всё работает как надо!' },
  { id: 2, author: 'Михаил П.', rating: 4, date: '03.11.2024', text: 'Хорошее качество, но цена кусается. В целом доволен.' }
];

const reviews = ref([]);
const newAuthor = ref('');
const newRating = ref(5);
const newText = ref('');

function loadReviews() {
  try {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    reviews.value = all[props.productId] || [...defaultReviews];
  } catch {
    reviews.value = [...defaultReviews];
  }
}

function saveReviews() {
  try {
    const all = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    all[props.productId] = reviews.value;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {}
}

watch(reviews, saveReviews, { deep: true });
watch(() => props.productId, loadReviews, { immediate: true });

const averageRating = computed(() => {
  if (!reviews.value.length) return 0;
  const sum = reviews.value.reduce((s, r) => s + r.rating, 0);
  return (sum / reviews.value.length).toFixed(1);
});

function addReview() {
  if (!newAuthor.value.trim() || !newText.value.trim()) return;
  reviews.value.unshift({
    id: Date.now(),
    author: newAuthor.value.trim(),
    rating: newRating.value,
    date: new Date().toLocaleDateString('ru-RU'),
    text: newText.value.trim()
  });
  newAuthor.value = '';
  newText.value = '';
  newRating.value = 5;
}
</script>

<template>
  <section class="reviews">
    <div class="reviews-header">
      <div>
        <h3>Отзывы покупателей</h3>
        <p class="rating-summary">
          <span class="rating-big">{{ averageRating }}</span>
          <span class="reviews-count">из 5 · {{ reviews.length }} отзывов</span>
        </p>
      </div>
    </div>

    <div class="review-form">
      <h4>Оставить отзыв</h4>
      <input v-model="newAuthor" class="form-input" type="text" placeholder="Ваше имя" />
      <select v-model.number="newRating" class="form-input">
        <option :value="5">★★★★★ Отлично</option>
        <option :value="4">★★★★ Хорошо</option>
        <option :value="3">★★★ Нормально</option>
        <option :value="2">★★ Плохо</option>
        <option :value="1">★ Ужасно</option>
      </select>
      <textarea v-model="newText" class="form-input" rows="3" placeholder="Ваш отзыв..."></textarea>
      <button class="button-primary" @click="addReview">Отправить отзыв</button>
    </div>

    <ul class="review-list">
      <li v-for="r in reviews" :key="r.id" class="review-item">
        <div class="review-head">
          <b>{{ r.author }}</b>
          <span class="stars">{{ '★'.repeat(r.rating) }}{{ '☆'.repeat(5 - r.rating) }}</span>
          <span class="review-date">{{ r.date }}</span>
        </div>
        <p class="review-text">{{ r.text }}</p>
      </li>
    </ul>
  </section>
</template>

<style scoped>
.reviews { margin-top: 32px; }
.reviews-header { margin-bottom: 24px; }
.reviews-header h3 { font-size: 22px; font-weight: 600; margin-bottom: 8px; }
.rating-summary { display: flex; align-items: baseline; gap: 10px; }
.rating-big { font-size: 36px; font-weight: 700; color: var(--text); }
.reviews-count { color: var(--text-secondary); font-size: 14px; }
.review-form {
  display: flex; flex-direction: column; gap: 10px;
  background: var(--bg-soft); border-radius: var(--radius);
  padding: 20px; margin-bottom: 24px;
}
.review-form h4 { font-size: 16px; margin-bottom: 4px; }
.form-input {
  width: 100%; padding: 10px 14px; border: 1px solid var(--border);
  border-radius: 8px; font-size: 14px; background: #fff; outline: none;
  resize: vertical;
}
.form-input:focus { border-color: var(--accent); }
.review-list { list-style: none; display: flex; flex-direction: column; gap: 16px; }
.review-item { padding-bottom: 16px; border-bottom: 1px solid var(--border); }
.review-head { display: flex; align-items: center; gap: 12px; margin-bottom: 6px; flex-wrap: wrap; }
.stars { color: #ffb400; letter-spacing: 1px; }
.review-date { color: var(--text-secondary); font-size: 13px; margin-left: auto; }
.review-text { font-size: 14px; line-height: 1.6; color: var(--text-secondary); }
</style>