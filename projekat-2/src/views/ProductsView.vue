<script setup lang="ts">
import DisplayProducts from '@/components/DisplayProducts.vue'
import LoadingIndicator from '@/components/LoadingIndicator.vue'
</script>

<template>
  <Suspense :timeout="0">
    <DisplayProducts />

    <template #fallback>
      <LoadingIndicator />
    </template>
  </Suspense>
</template>

<style scoped></style>
