<script setup lang="ts">
import { useAuthStore } from '@/stores/authentication'
import { useProductStore } from '@/stores/product'
import { isApiErrorCommon, type APIErrorCommon } from '@/types/errorApi'
import { useToast } from 'vue-toastification'

const productStore = useProductStore()
const authStore = useAuthStore()
const toast = useToast()

productStore.setProductsToAll()

async function getAllProducts() {
  try {
    await productStore.allProducts()
  } catch (error) {
    if (isApiErrorCommon(error)) {
      const apiError: APIErrorCommon = error as APIErrorCommon
      toast.error(`Error: ${apiError.code}`)
    } else {
      toast.error('Error occured')
    }
  }
}

async function getMineProducts() {
  try {
    await productStore.mineProducts()
  } catch (error) {
    if (isApiErrorCommon(error)) {
      const apiError: APIErrorCommon = error as APIErrorCommon
      toast.error(`Error: ${apiError.code}`)
    } else {
      toast.error('Error occured')
    }
  }
}
</script>

<template>
  <div class="filter-wrapper">
    <button
      class="filter-btn"
      :class="{ active: productStore.selectedProducts === 'all' }"
      @click="getAllProducts"
    >
      All
    </button>

    <button
      v-if="authStore.isAuthenticated"
      class="filter-btn"
      :class="{ active: productStore.selectedProducts === 'mine' }"
      @click="getMineProducts"
    >
      My Products
    </button>
  </div>
</template>

<style scoped>
.filter-wrapper {
  display: flex;
  gap: 16px;
  padding: 20px 0;
}

.filter-btn {
  padding: 10px 22px;
  font-size: 16px;
  border-radius: 10px;
  border: 2px solid #d0d0d0;
  background: #f3f3f3;
  cursor: pointer;
  transition: all 0.25s ease;
  color: #333;
}

.filter-btn:hover {
  background: #e7e7e7;
}

.filter-btn.active {
  background: #4a76e8;
  border-color: #4a76e8;
  color: white;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
}
</style>
