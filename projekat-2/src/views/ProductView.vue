<script setup lang="ts">
import LoadingIndicator from '@/components/LoadingIndicator.vue'
import { RepositoryFactory } from '@/repository/RepositoryFactory'
import type { ProductDto } from '@/types/product'
import type { GetProductRes } from '@/types/reponseApi'
import { onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const ProductRepository = RepositoryFactory.products

const loading = ref<boolean>(true)
const product = ref<ProductDto>()

onMounted(async () => {
  const id = route.params.id
  if (typeof id === 'string') {
    try {
      const response = await ProductRepository.getProduct(id)

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`)
      }

      const result: GetProductRes = await response.json()
      product.value = result.product
      console.log(result)
    } catch (e) {
      console.error(e)
    } finally {
      loading.value = false
    }
  }
})
</script>

<template>
  <div v-if="loading">
    <LoadingIndicator />
  </div>
  <div v-else class="page-wrapper">
    <div class="card">
      <!-- Left: Image -->
      <div class="image-wrapper">
        <img :src="product?.image_url" :alt="product?.title" />
      </div>

      <!-- Right: Details -->
      <div class="details">
        <h1 class="title">{{ product?.title }}</h1>
        <p class="description">{{ product?.description }}</p>
        <p class="price">${{ product?.price }}</p>
        <p
          :class="
            product?.quantity !== undefined && product?.quantity > 0 ? 'in-stock' : 'out-of-stock'
          "
        >
          {{
            product?.quantity !== undefined && product?.quantity
              ? `In Stock: ${product?.quantity}`
              : 'Out of Stock'
          }}
        </p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.page-wrapper {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: #f5f5f5;
  padding: 40px 0;
}
.card {
  background: white;
  width: 80%;
  max-width: 900px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  border-radius: 16px;
  padding: 30px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
  gap: 30px;
}

.image-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
}

.image-wrapper img {
  width: 100%;
  height: 350px;
  object-fit: cover;
  border-radius: 12px;
}

.details {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 16px;
}

.title {
  font-size: 28px;
  font-weight: bold;
}

.description {
  color: #555;
  font-size: 16px;
  line-height: 1.5;
}

.price {
  font-size: 22px;
  font-weight: bold;
}

.in-stock {
  color: #2e8b57;
  font-weight: bold;
}

.out-of-stock {
  color: #c0392b;
  font-weight: bold;
}

/* Responsive */
@media (max-width: 768px) {
  .card {
    grid-template-columns: 1fr;
  }

  .image-wrapper img {
    height: 250px;
  }
}
</style>
