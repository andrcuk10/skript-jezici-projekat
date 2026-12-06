<template>
  <div class="pagination-container">
    <button class="pagination-btn" :disabled="page <= 1" @click="changePage(page - 1)">
      Previous
    </button>

    <span class="page-indicator"> Page {{ page }} / {{ totalPages }} </span>

    <button class="pagination-btn" :disabled="page >= totalPages" @click="changePage(page + 1)">
      Next
    </button>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  total: number
  limit: number
  page: number
}

const props = defineProps<Props>()
const emit = defineEmits(['page-change'])

const totalPages = computed(() => {
  return Math.max(1, Math.ceil(props.total / props.limit))
})

function changePage(newPage: number) {
  emit('page-change', newPage)
}
</script>

<style scoped>
.pagination-container {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin: 25px 0;
}

.pagination-btn {
  padding: 8px 16px;
  background-color: #007bff;
  border: none;
  border-radius: 6px;
  color: white;
  cursor: pointer;
  font-size: 15px;
  font-weight: 500;
  transition: 0.2s ease;
}

.pagination-btn:disabled {
  background-color: #a0c4ff;
  cursor: not-allowed;
}

.pagination-btn:not(:disabled):hover {
  background-color: #0056d2;
}

.page-indicator {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}
</style>
