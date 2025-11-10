<script setup lang="ts">
import { useAuthStore } from '@/stores/authentication'
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'
import { z } from 'zod'
import { isApiErrorCommon, type APIErrorCommon } from '@/types/errorApi'

const authStore = useAuthStore()
const router = useRouter()
const toast = useToast()

const loginSchema = z.object({
  username: z
    .string()
    .min(2, 'Username mora imati 2 karaktera')
    .max(32, 'Username ne sme imati vise od 32 karaktera'),
  password: z
    .string()
    .min(8, 'Password mora imati 8 karaktera')
    .max(128, 'Password ne sme imati vise od 128 karaktera'),
})

const { errors, handleSubmit, isSubmitting, defineField } = useForm({
  validationSchema: toTypedSchema(loginSchema),
})

const [username, usernameAttrs] = defineField('username')
const [password, passwordAttrs] = defineField('password')

const login = handleSubmit(async (values) => {
  try {
    await authStore.login(values)

    toast.success('Successful login')
    router.push({ name: 'home' })
  } catch (error) {
    if (isApiErrorCommon(error)) {
      const apiError: APIErrorCommon = error as APIErrorCommon
      toast.error(`Error: ${apiError.code}`)
    } else {
      toast.error('Error occured')
    }
  }
})
</script>

<template>
  <div class="form-wrapper">
    <div class="form-container">
      <h2>Login</h2>

      <form @submit.prevent="login">
        <div class="form-group">
          <label for="username">Username</label>
          <input id="username" type="text" v-model="username" v-bind="usernameAttrs" />
          <span class="error" v-if="errors.username">{{ errors.username }}</span>
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input id="password" type="password" v-model="password" v-bind="passwordAttrs" />
          <span class="error" v-if="errors.password">{{ errors.password }}</span>
        </div>

        <button type="submit" :disabled="isSubmitting">
          {{ isSubmitting ? 'Login...' : 'Login' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped></style>
