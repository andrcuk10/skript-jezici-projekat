<script setup lang="ts">
import { showImagePlaceholder } from '@/utils/imageFallback'
import { useProductStore } from '@/stores/product'
import { isApiErrorCommon, type APIErrorCommon } from '@/types/errorApi'
import type { ProductDto } from '@/types/product'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import DialogButton from './DialogButton.vue'
import { useAuthStore } from '@/stores/authentication'
import { ref } from 'vue'

const props = defineProps<{
  product: ProductDto
}>()

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB')
}

const productStore = useProductStore()
const authStore = useAuthStore()
const toast = useToast()
const router = useRouter()

const updatedTitle = ref(props.product.title)

async function creatorProducts() {
  try {
    await productStore.userProducts(props.product.creator.user_id)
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

async function updateProduct() {
  try {
    await productStore.updateProduct(props.product.product_id, { title: updatedTitle.value })
    toast.success('You have successfully updated the product')
  } catch (error) {
    if (isApiErrorCommon(error)) {
      const apiError: APIErrorCommon = error as APIErrorCommon
      toast.error(`Error: ${apiError.code}`)
    } else {
      toast.error('Error occured')
    }
  }
}

async function deleteProduct() {
  try {
    await productStore.deleteProduct(props.product.product_id)
    toast.success('You have successfully deleted the product')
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
  <div class="product-card">
    <img
      :src="product.image_url"
      alt="product image"
      class="product-image"
      @error="showImagePlaceholder"
      @click="openProduct(product.product_id)"
    />

    <h3 class="title">{{ product.title }}</h3>

    <p class="creator">
      Uploaded by
      <strong class="creator-name" @click="creatorProducts">{{ product.creator.username }}</strong>
    </p>

    <p class="date">Created: {{ formatDate(product.created_at) }}</p>

    <div class="actions" v-if="authStore.user.user_id === product.creator.user_id">
      <DialogButton @handleConfirm="updateProduct()">
        <template v-slot:icon>✏️</template>
        <template #title> Update product title </template>
        <template #body>
          <div class="form-group">
            <label for="title">Username</label>
            <input id="title" type="text" v-model="updatedTitle" />
          </div>
        </template>
        <template #buttonText> Update </template>
      </DialogButton>
      <DialogButton @handleConfirm="deleteProduct">
        <template v-slot:icon>🗑️</template>
        <template #title> Delete Product </template>
        <template #body> Are you sure you want to delete this product? </template>
        <template #buttonText> Yes, delete </template>
      </DialogButton>
    </div>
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

  position: relative;
  padding-bottom: 40px;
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

/* actions */
.actions {
  position: absolute;
  bottom: 8px;
  left: 8px;
  display: flex;
  gap: 10px;
}
</style>
