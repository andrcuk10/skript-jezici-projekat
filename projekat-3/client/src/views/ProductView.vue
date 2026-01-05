<script setup lang="ts">
import LoadingIndicator from '@/components/LoadingIndicator.vue'
import ProductForm from '@/components/ProductForm.vue'
import { RepositoryFactory } from '@/repository/RepositoryFactory'
import { useAuthStore } from '@/stores/authentication'
import { useOrderStore } from '@/stores/order'
import { isApiErrorCommon, type APIErrorCommon } from '@/types/errorApi'
import type { BaseOrderDto } from '@/types/order'
import type { Product, ProductDto } from '@/types/product'
import type { GetProductRes } from '@/types/reponseApi'
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { useToast } from 'vue-toastification'
import { socket } from '@/stores/socket'

const route = useRoute()
const ProductRepository = RepositoryFactory.products
const authStore = useAuthStore()
const orderStore = useOrderStore()
const toast = useToast()

const loading = ref<boolean>(true)
const product = ref<ProductDto>()
const quantity = ref<number>(0)
const editing = ref<boolean>(false)
const canBuy = computed(() => {
  if (product.value?.quantity !== undefined) {
    return product.value?.quantity >= quantity.value
  }
  return true
})

async function orderProduct() {
  if (canBuy.value) {
    const order: BaseOrderDto = {
      value: product.value?.price !== undefined ? product.value?.price : 0,
      quantity: product.value?.quantity !== undefined ? quantity.value : 0,
      user_id: authStore.user.user_id,
      product_id: product.value?.product_id !== undefined ? product.value?.product_id : '',
    }

    try {
      await orderStore.createOrder(order)

      // if (product.value?.quantity !== undefined) {
      //   const newQuantity = product.value?.quantity - quantity.value
      //   product.value = {
      //     ...product.value,
      //     quantity: newQuantity,
      //   }
      // }
      toast.success('Successful created order')
    } catch (error) {
      if (isApiErrorCommon(error)) {
        const apiError: APIErrorCommon = error as APIErrorCommon
        toast.error(`Error: ${apiError.code}`)
      } else {
        toast.error('Error occured')
      }
    }
  }
}

function toggleEditing() {
  editing.value = !editing.value
}

function productUpdated(updatedProduct: Product) {
  product.value = {
    ...product.value,
    ...updatedProduct,
  } as ProductDto

  toggleEditing()
}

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

      socket.connect()
      socket.emit('join-product', id)

      socket.on("product-updated", (payload) => {
        if (product.value && payload.productId === product.value.product_id) {
          product.value.quantity = payload.quantity;
        }
      });
    } catch (error) {
      if (isApiErrorCommon(error)) {
        const apiError: APIErrorCommon = error as APIErrorCommon
        toast.error(`Error: ${apiError.code}`)
      } else {
        toast.error('Error occured')
      }
    } finally {
      loading.value = false
    }
  }
})

onUnmounted(() => {
  socket.off("product-updated");
  socket.disconnect()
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

        <div class="order-product" v-if="product?.creator.user_id !== authStore.user.user_id">
          <form @submit.prevent="orderProduct" class="order-form">
            <!-- Količina -->
            <div class="form-group">
              <label for="quantity">Količina</label>
              <input id="quantity" type="number" min="1" step="1" v-model="quantity" />
            </div>

            <button
              type="submit"
              class="btn"
              :class="
                product?.quantity !== undefined && product?.quantity > 0
                  ? 'in-stock-btn'
                  : 'out-of-stock-btn'
              "
            >
              {{
                product?.quantity !== undefined && product?.quantity > 0 ? 'BUY' : 'OUT OF STOCK'
              }}
            </button>
          </form>

          <p v-if="!canBuy" class="error-message">You cannot buy more than available stock.</p>
        </div>
        <div v-else>
          <button @click="toggleEditing" class="edit-btn">
            {{ editing ? 'Cancel edit' : 'Edit product' }}
          </button>

          <!-- Forma se prikazuje samo ako je editing = true -->
          <ProductForm v-if="editing" :product="product" @product-updated="productUpdated" />
        </div>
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
  align-items: flex-start;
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

/* order form */
.order-form {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 10px;
}

.quantity-wrapper {
  display: flex;
  flex-direction: column;
}

.quantity-wrapper label {
  font-size: 14px;
  margin-bottom: 4px;
  color: #444;
}

.quantity-wrapper input {
  padding: 6px 10px;
  font-size: 16px;
  border: 1px solid #ccc;
  border-radius: 6px;
  width: 100px;
}

.btn {
  padding: 8px 16px;
  border: none;
  font-size: 15px;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.25s ease;
}

/* Ako ima na stanju */
.in-stock-btn {
  background-color: #2ecc71;
  color: white;
}

.in-stock-btn:hover {
  background-color: #27ae60;
}

/* Ako nema na stanju */
.out-of-stock-btn {
  background-color: #e74c3c;
  color: white;
  cursor: not-allowed;
}

.out-of-stock-btn:hover {
  background-color: #c0392b;
}

.error-message {
  color: #e74c3c;
  margin-top: 6px;
  font-size: 14px;
}

.edit-btn {
  padding: 8px 16px;
  border-radius: 6px;
  border: none;
  font-size: 14px;
  background-color: #3498db;
  color: white;
  cursor: pointer;
  transition: 0.25s ease;
  margin-bottom: 12px;
}

.edit-btn:hover {
  background-color: #2980b9;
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
