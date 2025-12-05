<script setup lang="ts">
import { useAuthStore } from '@/stores/authentication'
// import { useProductStore } from '@/stores/product'
import { ref } from 'vue'

// const productStore = useProductStore()
const authStore = useAuthStore()
const showingMine = ref(false)

function toggle() {
  showingMine.value = !showingMine.value
}

function showAll() {
  if (authStore.isAuthenticated) {
    toggle()
  }
}

function showMine() {
  toggle()
}
</script>

<template>
  <div class="filter-container">
    <button class="filter-btn" :class="{ active: !showingMine }" @click="showAll()">
      All Products
    </button>

    <button
      v-if="authStore.isAuthenticated"
      class="filter-btn"
      :class="{ active: showingMine }"
      @click="showMine()"
    >
      My Products
    </button>
  </div>
</template>

<style scoped>
.filter-container {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin: 0 auto 25px auto;
}

.filter-btn {
  padding: 10px 22px;
  background: #f3f3f3;
  color: #555;
  border: none;
  border-radius: 25px;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition:
    background 0.25s,
    color 0.25s,
    transform 0.15s;
  box-shadow: 0px 3px 10px rgba(0, 0, 0, 0.07);
}

/* hover efekat */
.filter-btn:hover {
  background: #e5e5e5;
  transform: translateY(-1px);
}

/* aktivno dugme */
.filter-btn.active {
  background: #3b82f6;
  color: white;
}
</style>
