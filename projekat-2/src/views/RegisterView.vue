<script setup lang="ts">
import { toTypedSchema } from '@vee-validate/zod'
import { useForm } from 'vee-validate'
import z from 'zod'

const registerSchema = toTypedSchema(
  z
    .object({
      username: z
        .string()
        .min(2, 'Username mora imati 2 karaktera')
        .max(32, 'Username ne sme imati vise od 32 karaktera'),
      password: z
        .string()
        .min(8, 'Password mora imati 8 karaktera')
        .max(128, 'Password ne sme imati vise od 128 karaktera'),
      confirm: z.string(),
    })
    .refine((data) => data.password === data.confirm, {
      message: 'Confirm password se ne poklapa sa password',
      path: ['confirm'],
    }),
)

const { values, errors, handleSubmit, isSubmitting, defineField } = useForm({
  validationSchema: registerSchema,
})

const [username, usernameAttrs] = defineField('username')
const [password, passwordAttrs] = defineField('password')
const [confirm, confirmAttrs] = defineField('confirm')

const register = handleSubmit((values) => {
  alert(JSON.stringify(values, null, 2))
})
</script>

<template>
  <div class="form-wrapper">
    <div class="form-container">
      <h2>Register</h2>

      <form @submit.prevent="register">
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

        <div class="form-group">
          <label for="confirm">Confirm Password</label>
          <input id="confirm" type="password" v-model="confirm" v-bind="confirmAttrs" />
          <span class="error" v-if="errors.confirm">{{ errors.confirm }}</span>
        </div>

        <button type="submit" :disabled="isSubmitting">
          {{ isSubmitting ? 'Register...' : 'Register' }}
        </button>

        <pre>{{ values }}</pre>
      </form>
    </div>
  </div>
</template>

<style scoped></style>
