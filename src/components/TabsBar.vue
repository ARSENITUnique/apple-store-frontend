<script setup>
defineProps({
  tabs: { type: Array, required: true },     // [{ key, label }]
  active: { type: String, required: true }
});
const emit = defineEmits(['update:active']);
</script>

<template>
  <div class="tabs">
    <button
      v-for="tab in tabs"
      :key="tab.key"
      class="tab"
      :class="{ active: active === tab.key }"
      @click="emit('update:active', tab.key)"
    >
      {{ tab.label }}
    </button>
  </div>
</template>

<style scoped>
.tabs {
  display: flex; gap: 4px; border-bottom: 1px solid var(--border);
  margin-bottom: 24px; overflow-x: auto;
}
.tab {
  padding: 12px 20px; font-size: 15px; color: var(--text-secondary);
  position: relative; transition: color 0.2s; white-space: nowrap;
}
.tab:hover { color: var(--text); }
.tab.active { color: var(--text); font-weight: 600; }
.tab.active::after {
  content: ''; position: absolute; bottom: -1px; left: 0; right: 0;
  height: 2px; background: var(--accent); border-radius: 2px;
}
</style>