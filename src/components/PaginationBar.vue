<script setup>
import { computed } from 'vue';

const props = defineProps({
  currentPage: { type: Number, required: true },
  totalPages: { type: Number, required: true }
});

const emit = defineEmits(['update:currentPage']);

const pages = computed(() => {
  const arr = [];
  const total = props.totalPages;
  const current = props.currentPage;
  if (total <= 7) {
    for (let i = 1; i <= total; i++) arr.push(i);
    return arr;
  }
  arr.push(1);
  if (current > 4) arr.push('...');
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  for (let i = start; i <= end; i++) arr.push(i);
  if (current < total - 3) arr.push('...');
  arr.push(total);
  return arr;
});

function goTo(page) {
  if (typeof page !== 'number' || page === props.currentPage) return;
  if (page < 1 || page > props.totalPages) return;
  emit('update:currentPage', page);
}
</script>

<template>
  <nav class="pagination">
    <button class="page-btn nav" :disabled="currentPage === 1" @click="goTo(currentPage - 1)">‹</button>
    <template v-for="(p, i) in pages" :key="i">
      <span v-if="p === '...'" class="page-dots">…</span>
      <button v-else class="page-btn" :class="{ active: p === currentPage }" @click="goTo(p)">{{ p }}</button>
    </template>
    <button class="page-btn nav" :disabled="currentPage === totalPages" @click="goTo(currentPage + 1)">›</button>
  </nav>
</template>

<style scoped>
.pagination { display: flex; justify-content: center; align-items: center; gap: 6px; margin-top: 40px; }
.page-btn {
  min-width: 40px; height: 40px; padding: 0 12px;
  border-radius: 10px; border: 1px solid var(--border);
  background: #fff; font-size: 14px; color: var(--text); transition: all 0.2s;
}
.page-btn:hover:not(:disabled) { border-color: var(--accent); color: var(--accent); }
.page-btn.active { background: var(--accent); color: #fff; border-color: var(--accent); }
.page-btn.nav { font-size: 20px; font-weight: 600; }
.page-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.page-dots { padding: 0 6px; color: var(--text-secondary); }
</style>