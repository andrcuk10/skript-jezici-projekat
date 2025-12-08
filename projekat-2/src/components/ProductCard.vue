<script setup lang="ts">
import { useProductStore } from '@/stores/product'
import { isApiErrorCommon, type APIErrorCommon } from '@/types/errorApi'
import type { ProductDto } from '@/types/product'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'

const props = defineProps<{
  product: ProductDto
}>()

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB')
}

const productStore = useProductStore()
const toast = useToast()
const router = useRouter()

async function creatorProducts() {
  try {
    await productStore.getProducts({ creator: props.product.creator.user_id, page: 1 })
  } catch (error) {
    if (isApiErrorCommon(error)) {
      const apiError: APIErrorCommon = error as APIErrorCommon
      toast.error(`Error: ${apiError.code}`)
    } else {
      toast.error('Error occured')
    }
  }
}

function openProduct(id: string) {
  router.push({
    name: 'product',
    params: { id: id },
  })
}
</script>

<template>
  <div class="product-card">
    <img
      :src="product.image_url"
      alt="product image"
      class="product-image"
      @click="openProduct(product.product_id)"
    />

    <h3 class="title">{{ product.title }}</h3>

    <p class="creator">
      Uploaded by
      <strong class="creator-name" @click="creatorProducts">{{ product.creator.username }}</strong>
    </p>

    <p class="date">Created: {{ formatDate(product.created_at) }}</p>
  </div>
</template>

<style scoped>
.product-card {
  background: #ffffff;
  border-radius: 12px;
  padding: 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: transform 0.15s ease;
}

.product-card:hover {
  transform: translateY(-4px);
}

.product-image {
  width: 100%;
  aspect-ratio: 1 / 1;
  object-fit: cover;
  border-radius: 10px;
  cursor: pointer;
}

.title {
  font-size: 18px;
  font-weight: 600;
}

.creator-name {
  cursor: pointer;
}

.creator,
.date {
  font-size: 14px;
  color: #555;
}
</style>
