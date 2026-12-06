<template>
  <div class="order-card">
    <p><strong>Order ID:</strong> {{ order.order_id }}</p>
    <p><strong>Product Value:</strong> ${{ order.value }}</p>
    <p><strong>Quantity:</strong> {{ order.quantity }}</p>
    <p><strong>Total Price:</strong> ${{ order.value * order.quantity }}</p>
    <p><strong>Created At:</strong> {{ new Date(order.created_at).toLocaleString() }}</p>
  </div>
</template>

<script setup lang="ts">
import type { OrderDto } from '@/types/order'

defineProps<{
  order: OrderDto
}>()
</script>

<style scoped>
.order-card {
  background: white;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.order-card p {
  margin: 0;
  font-size: 15px;
  color: #444;
}
</style>
