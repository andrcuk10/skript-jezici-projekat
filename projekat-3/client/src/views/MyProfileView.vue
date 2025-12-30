<script setup lang="ts">
import DisplayOrders from '@/components/DisplayOrders.vue'
import LoadingIndicator from '@/components/LoadingIndicator.vue'
</script>

<template>
  <Suspense>
    <DisplayOrders />

    <template #fallback>
      <LoadingIndicator />
    </template>
  </Suspense>
</template>
