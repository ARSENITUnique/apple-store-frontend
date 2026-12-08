<script setup>
import { RouterView } from 'vue-router';
import HeaderBar from './components/HeaderBar.vue';
import AppFooter from './components/AppFooter.vue';
</script>

<template>
  <HeaderBar />
  <main class="container main">
    <RouterView />
  </main>
  <AppFooter />
</template>

<style scoped>
.main {
  padding-top: 32px;
  padding-bottom: 64px;
  min-height: calc(100vh - 60px - 300px);
}
</style>