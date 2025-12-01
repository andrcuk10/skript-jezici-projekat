<script setup lang="ts">
import { RepositoryFactory } from '@/repository/RepositoryFactory'
import { onMounted } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()

const ProductRepository = RepositoryFactory.products

onMounted(async () => {
  const id = route.params.id
  if (typeof id === 'string') {
    try {
      const response = await ProductRepository.getProduct(id)

      if (!response.ok) {
        throw new Error(`Response status: ${response.status}`)
      }

      const result = await response.json()
      console.log(result)
    } catch (e) {
      console.error(e)
    }
  }
})
</script>

<template>
  <h1>Product View</h1>
  <p>{{ route.params.id }}</p>
</template>

<style scoped></style>
