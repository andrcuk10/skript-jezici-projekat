<script setup lang="ts">
import TheFooter from './components/TheFooter.vue'
import TheNavigation from './components/TheNavigation.vue'
</script>

<template>
  <div class="app">
    <TheNavigation />

    <div class="container">
      <RouterView />
    </div>

    <TheFooter />
  </div>
</template>

<style scoped>
* {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
  font-family: sans-serif;
  font-weight: 400;
  text-decoration: none;
}
.app {
  min-height: 100vh;
  position: relative;
  background-color: #ffffff;
}
.container {
  padding: 100px 20px 0 20px;
  max-width: 1140px;
  margin: 0 auto;
}
</style>
