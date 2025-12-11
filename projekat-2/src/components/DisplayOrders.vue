<script setup lang="ts">
import PaginationComponent from '@/components/PaginationComponent.vue'
import { useAuthStore } from '@/stores/authentication'
import { useOrderStore } from '@/stores/order'
import OrderCard from './OrderCard.vue'
import { isApiErrorCommon, type APIErrorCommon } from '@/types/errorApi'
import { useToast } from 'vue-toastification'

const orderStore = useOrderStore()
const authStore = useAuthStore()
const toast = useToast()

try {
  const token = localStorage.getItem('token')
  await orderStore.getOrders(authStore.user.user_id, token)
} catch (error) {
  if (isApiErrorCommon(error)) {
    const apiError: APIErrorCommon = error as APIErrorCommon
    toast.error(`Error: ${apiError.code}`)
  } else {
    toast.error('Error occured')
  }
}

function changePage(newPage: number) {
  const token = localStorage.getItem('token')
  orderStore.changePage(newPage)
  orderStore.getOrders(authStore.user.user_id, token)
}
</script>

<template>
  <div class="orders-page">
    <h1 class="title">Your Orders</h1>

    <PaginationComponent
      :total="orderStore.total"
      :limit="orderStore.limit"
      :page="orderStore.page"
      @page-change="(newPage) => changePage(newPage)"
    />

    <div class="orders-grid" v-if="orderStore.orders.length > 0">
      <OrderCard v-for="order in orderStore.orders" :key="order.order_id" :order="order" />
    </div>
    <div class="empty-orders" v-else>
      <p>You don't have any orders yet.</p>
    </div>
  </div>
</template>

<style scoped>
.orders-page {
  min-height: 100vh;
  background: #f7f7f7;
  padding: 40px 20px;
}

.title {
  font-size: 32px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 40px;
}

.orders-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.empty-orders {
  text-align: center;
}
</style>
