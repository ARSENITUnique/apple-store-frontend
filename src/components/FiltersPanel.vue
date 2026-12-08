<script setup>
defineProps({
  search: String,
  selectedCategories: Array,
  categories: Array,
  sortBy: String,
  minPrice: [Number, String],
  maxPrice: [Number, String]
});

const emit = defineEmits([
  'update:search', 'update:selectedCategories', 'update:sortBy',
  'update:minPrice', 'update:maxPrice'
]);

function toggleCategory(cat, current) {
  const list = [...current];
  const idx = list.indexOf(cat);
  if (idx === -1) list.push(cat);
  else list.splice(idx, 1);
  emit('update:selectedCategories', list);
}
</script>

<template>
  <aside class="filters">
    <h2 class="filters-title">Фильтры</h2>

    <div class="filter-group">
      <label class="filter-label">Поиск</label>
      <input type="text" class="filter-input" placeholder="Название товара..."
        :value="search" @input="emit('update:search', $event.target.value)" />
    </div>

    <div class="filter-group">
      <label class="filter-label">Категории</label>
      <div class="checkbox-list">
        <label v-for="cat in categories" :key="cat" class="checkbox-item">
          <input
            type="checkbox"
            :checked="selectedCategories.includes(cat)"
            @change="toggleCategory(cat, selectedCategories)"
          />
          <span>{{ cat }}</span>
        </label>
      </div>
    </div>

    <div class="filter-group">
      <label class="filter-label">Цена, ₽</label>
      <div class="price-row">
        <input type="number" class="filter-input" placeholder="от"
          :value="minPrice" @input="emit('update:minPrice', $event.target.value)" />
        <input type="number" class="filter-input" placeholder="до"
          :value="maxPrice" @input="emit('update:maxPrice', $event.target.value)" />
      </div>
    </div>

    <div class="filter-group">
      <label class="filter-label">Сортировка</label>
      <select class="filter-input" :value="sortBy" @change="emit('update:sortBy', $event.target.value)">
        <option value="default">По умолчанию</option>
        <option value="price-asc">Цена ↑</option>
        <option value="price-desc">Цена ↓</option>
        <option value="name">По названию</option>
      </select>
    </div>
  </aside>
</template>

<style scoped>
.filters {
  background: var(--bg-soft); border-radius: var(--radius);
  padding: 24px; height: fit-content; position: sticky; top: 92px;
}
.filters-title { font-size: 18px; font-weight: 600; margin-bottom: 20px; }
.filter-group { margin-bottom: 18px; }
.filter-label { display: block; font-size: 13px; color: var(--text-secondary); margin-bottom: 6px; }
.filter-input {
  width: 100%; padding: 9px 12px; border: 1px solid var(--border);
  border-radius: 8px; font-size: 14px; background: #fff;
  outline: none; transition: border-color 0.2s;
}
.filter-input:focus { border-color: var(--accent); }
.price-row { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.checkbox-list { display: flex; flex-direction: column; gap: 8px; }
.checkbox-item {
  display: flex; align-items: center; gap: 8px;
  font-size: 14px; cursor: pointer; color: var(--text);
}
.checkbox-item input[type="checkbox"] {
  width: 18px; height: 18px; accent-color: var(--accent); cursor: pointer;
}
</style>