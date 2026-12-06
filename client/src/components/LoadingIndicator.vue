<template>
  <div class="loading-container">
    <div class="spinner"></div>
    <p class="loading-text">Loading...</p>
  </div>
</template>

<style scoped>
/* Wrapper koji sprečava spajanje headera i footera */
.loading-container {
  min-height: 70vh; /* pravi stabilan prostor dok se učitava */
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 12px;
}

/* Spinner */
.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #dcdcdc;
  border-top-color: #3b82f6;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}

/* Tekst */
.loading-text {
  font-size: 16px;
  color: #555;
}

/* Animacija */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>
