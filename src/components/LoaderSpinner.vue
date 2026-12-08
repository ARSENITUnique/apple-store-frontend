<template>
  <div class="loader">
    <div class="spinner"></div>
    <p>Загрузка...</p>
  </div>
</template>

<style scoped>
.loader { display: flex; flex-direction: column; align-items: center; padding: 80px 0; color: var(--text-secondary); }
.spinner {
  width: 32px; height: 32px;
  border: 3px solid var(--border); border-top-color: var(--accent);
  border-radius: 50%; animation: spin 0.8s linear infinite; margin-bottom: 16px;
}
@keyframes spin { to { transform: rotate(360deg); } }
</style>