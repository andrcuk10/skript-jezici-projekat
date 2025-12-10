<template>
  <span class="icon" @click="showModal = true">
    <slot name="icon"></slot>
  </span>

  <Teleport to="body">
    <div v-if="showModal" class="background" @click="showModal = false">
      <div class="modal" @click.stop>
        <!-- Close button -->
        <button class="close-btn" @click="closeModal">✖</button>

        <!-- Title -->
        <h2 class="modal-title">
          <slot name="title"></slot>
        </h2>

        <!-- Body -->
        <div class="modal-body">
          <slot name="body"></slot>
        </div>

        <!-- Buttons -->
        <div class="modal-buttons">
          <!-- Confirm button -->
          <button class="confirm-btn" @click="handleConfirm">
            <slot name="buttonText"></slot>
          </button>

          <!-- Cancel button -->
          <button class="cancel-btn" @click="closeModal">Cancel</button>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits(['handleConfirm'])
const showModal = ref(false)

const closeModal = () => {
  showModal.value = false
}

const handleConfirm = () => {
  closeModal()
  emit('handleConfirm')
}
</script>

<style scoped>
/* Trigger icon */
.icon {
  cursor: pointer;
  font-size: 18px;
  padding: 4px 6px;
  border-radius: 6px;
  transition: 0.2s;
}

.icon:hover {
  background-color: #e0e0e0;
}

/* Background overlay */
.background {
  display: flex;
  justify-content: center;
  align-items: center;
  position: fixed;
  inset: 0;
  background-color: rgba(0, 0, 0, 0.65);
  z-index: 1000;
}

/* Modal container */
.modal {
  background: #ffffff;
  width: 400px;
  max-width: 90%;
  padding: 1.8rem;
  border-radius: 10px;
  position: relative;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
  animation: fadeIn 0.25s ease-out;
}

/* Close button */
.close-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 18px;
  opacity: 0.7;
  transition: 0.2s;
}

.close-btn:hover {
  opacity: 1;
}

/* Title */
.modal-title {
  margin: 0 0 1rem 0;
  font-size: 20px;
  font-weight: 600;
}

/* Body */
.modal-body {
  margin-bottom: 1.4rem;
  font-size: 16px;
}

/* Buttons wrapper */
.modal-buttons {
  display: flex;
  justify-content: flex-end;
  gap: 10px;
}

/* Confirm button */
.confirm-btn {
  width: 100%;
  padding: 0.8rem;
  background: #ff8a65;
  border: none;
  color: white;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}

.confirm-btn:hover {
  background: #ff7043;
}

/* Cancel */
.cancel-btn {
  padding: 0.7rem 1.2rem;
  background: #e0e0e0;
  border: none;
  color: #333;
  font-weight: 600;
  border-radius: 6px;
  cursor: pointer;
  transition: 0.2s;
}
.cancel-btn:hover {
  background: #cfcfcf;
}

@keyframes fadeIn {
  from {
    transform: scale(0.93);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
</style>
