<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import { useToast } from 'vue-toastification'
import { z } from 'zod'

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

const { values, errors, handleSubmit, isSubmitting, defineField } = useForm({
  validationSchema: toTypedSchema(loginSchema),
})

const [username, usernameAttrs] = defineField('username')
const [password, passwordAttrs] = defineField('password')

const login = handleSubmit(async (values) => {
  try {
    const myPromise = new Promise((resolve, reject) => {
      setTimeout(() => {
        reject(values)
      }, 2000)
    })

    const result = await myPromise
    toast.success('Successful login')
    console.log(result)
  } catch (error) {
    console.error(error)
    toast.error('Error occured')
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

        <pre>{{ values }}</pre>

        <button type="submit" :disabled="isSubmitting">
          {{ isSubmitting ? 'Login...' : 'Login' }}
        </button>
      </form>
    </div>
  </div>
</template>

<style scoped></style>
