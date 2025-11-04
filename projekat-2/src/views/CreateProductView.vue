<script setup lang="ts">
import { useForm } from 'vee-validate'
import { toTypedSchema } from '@vee-validate/zod'
import { z } from 'zod'
import { RepositoryFactory } from '@/repository/RepositoryFactory'

const ProductRepository = RepositoryFactory.products

const schema = z.object({
  name: z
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

const [name, nameAttrs] = defineField('name')
const [description, descriptionAttrs] = defineField('description')
const [price, priceAttrs] = defineField('price')
const [quantity, quantityAttrs] = defineField('quantity')

const createProduct = handleSubmit(async (values, { resetForm }) => {
  try {
    const response = await ProductRepository.createProduct(values)
    console.log(response)
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`)
    }

    const result = await response.json()
    console.log(result)

    resetForm()
  } catch (error) {
    console.error(error)
  }
})
</script>

<template>
  <div class="form-wrapper">
    <div class="form-container">
      <h2>Dodaj proizvod</h2>

      <form @submit.prevent="createProduct">
        <!-- Naziv proizvoda -->
        <div class="form-group">
          <label for="name">Naziv proizvoda</label>
          <input id="name" type="text" v-model="name" v-bind="nameAttrs" />
          <span class="error" v-if="errors.name">{{ errors.name }}</span>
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
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/004/141/669/small/no-photo-or-blank-image-icon-loading-images-or-missing-image-mark-image-not-available-or-image-coming-soon-sign-simple-nature-silhouette-in-frame-isolated-illustration-vector.jpg"
            alt="Placeholder"
            class="product-image"
          />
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
