<script setup lang="ts">
import TheNavigation from './components/TheNavigation.vue'
</script>

<template>
  <div class="app">
    <TheNavigation />

    <RouterView />
  </div>
</template>

<style scoped>
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
  font-family: sans-serif;
  font-weight: 400;
}
.app {
  min-height: 100vh;
  position: relative;
  background-color: #ffffff;
}
</style>
