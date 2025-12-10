<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'

import { ref } from 'vue'
import { useToast } from 'vue-toastification'
import type { Product } from '@/types/product'
import { useProductStore } from '@/stores/product'
import { isApiErrorCommon, type APIErrorCommon } from '@/types/errorApi'

function getRandomInt(min: number, max: number): number {
  min = Math.ceil(min)
  max = Math.floor(max)
  return Math.floor(Math.random() * (max - min + 1)) + min
}

const image = ref<string>(
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcAtu_MJr5s8ZPqarl-I9M06w1RTwHOP0iHw&s',
)

async function fetchImage(): Promise<string | boolean> {
  try {
    const response = await fetch(`https://picsum.photos/id/${getRandomInt(0, 1000)}/200`)

    if (!response.ok) return false

    return response.url
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    return false
  }
}

async function productImage() {
  let img = await fetchImage()

  while (!img) {
    img = await fetchImage()
  }

  if (typeof img === 'string') image.value = img
}

productImage()

const schema = z.object({
  title: z
    .string()
    .min(3, 'Naziv proizvoda mora imati najmanje 3 karaktera.')
    .max(50, 'Naziv proizvoda ne može imati više od 50 karaktera.'),
  description: z
    .string()
    .min(10, 'Opis mora imati najmanje 10 karaktera.')
    .max(500, 'Opis ne može imati više od 500 karaktera.'),
  price: z.number().refine((val) => Number(val) > 0, 'Cena mora biti pozitivan broj.'),
  quantity: z.number().refine((val) => Number(val) > 0, 'Količina mora biti pozitivan broj.'),
})

const { errors, handleSubmit, isSubmitting, defineField } = useForm({
  validationSchema: toTypedSchema(schema),
})

const [name, nameAttrs] = defineField('title')
const [description, descriptionAttrs] = defineField('description')
const [price, priceAttrs] = defineField('price')
const [quantity, quantityAttrs] = defineField('quantity')

const toast = useToast()
const productStore = useProductStore()

const updateProduct = handleSubmit(async (values, { resetForm }) => {
  try {
    const product: Product = { ...values, image_url: image.value }
    const token = localStorage.getItem('token')
    await productStore.saveProduct(product, token)

    toast.success('Successful updated product')

    resetForm()
    productImage()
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
      <h2>Dodaj proizvod</h2>

      <form @submit.prevent="updateProduct">
        <!-- Naziv proizvoda -->
        <div class="form-group">
          <label for="name">Naziv proizvoda</label>
          <input id="name" type="text" v-model="name" v-bind="nameAttrs" />
          <span class="error" v-if="errors.title">{{ errors.title }}</span>
        </div>

        <!-- Opis proizvoda -->
        <div class="form-group">
          <label for="description">Opis proizvoda</label>
          <textarea
            id="description"
            rows="4"
            v-model="description"
            v-bind="descriptionAttrs"
          ></textarea>
          <span class="error" v-if="errors.description">{{ errors.description }}</span>
        </div>

        <!-- Cena -->
        <div class="form-group">
          <label for="price">Cena (RSD)</label>
          <input id="price" type="number" v-model="price" v-bind="priceAttrs" />
          <span class="error" v-if="errors.price">{{ errors.price }}</span>
        </div>

        <!-- Količina -->
        <div class="form-group">
          <label for="quantity">Količina</label>
          <input id="quantity" type="number" v-model="quantity" v-bind="quantityAttrs" />
          <span class="error" v-if="errors.quantity">{{ errors.quantity }}</span>
        </div>

        <!-- Slika -->
        <div class="form-group">
          <label>Slika</label>
          <img :src="image" alt="Placeholder" class="product-image" />
        </div>

        <button type="submit" :disabled="isSubmitting">
          {{ isSubmitting ? 'Cuvanje proizvoda...' : 'Dodaj proizvod' }}
        </button>
      </form>

      <!-- <div v-if="submitted" class="success">✅ Uspešno ste dodali proizvod!</div> -->
    </div>
  </div>
</template>

<style scoped></style>
