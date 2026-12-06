<script setup lang="ts">
import { useProductStore } from '@/stores/product'
import ProductCard from './ProductCard.vue'
import PaginationComponent from './PaginationComponent.vue'
import SliderBar from './SliderBar.vue'
import { isApiErrorCommon, type APIErrorCommon } from '@/types/errorApi'
import { useToast } from 'vue-toastification'

const productStore = useProductStore()
const toast = useToast()

try {
  await productStore.getProducts({
    page: productStore.page,
    limit: productStore.limit,
  })
} catch (error) {
  if (isApiErrorCommon(error)) {
    const apiError: APIErrorCommon = error as APIErrorCommon
    toast.error(`Error: ${apiError.code}`)
  } else {
    toast.error('Error occured')
  }
}

function changePage(newPage: number) {
  productStore.changePage(newPage)
  productStore.getProducts()
}
</script>

<template>
  <SliderBar />
  <PaginationComponent
    :total="productStore.total"
    :limit="productStore.limit"
    :page="productStore.page"
    @page-change="(newPage) => changePage(newPage)"
  />

  <div class="products-container">
    <!-- Ako nema proizvoda -->
    <h2 v-if="productStore.products.length === 0" class="empty">No products to display</h2>

    <!-- Ako ima proizvoda -->
    <div v-else class="grid-wrapper">
      <ProductCard
        v-for="product in productStore.products"
        :key="product.product_id"
        :product="product"
      />
    </div>
  </div>
</template>

<style scoped>
/* Ukupni wrapper – omogućava razdvajanje od footera */
.products-container {
  min-height: 70vh; /* da se footer ne slepi */
  padding: 20px;
}

/* Poruka kada nema proizvoda */
.empty {
  text-align: center;
  margin-top: 40px;
}

/* Grid – 4 kolone */
.grid-wrapper {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-top: 20px;
}
</style>
