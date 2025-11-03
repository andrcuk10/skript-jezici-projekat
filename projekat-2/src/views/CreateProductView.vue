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

<style scoped>
/* ---------- OSNOVNI LAYOUT ---------- */
.form-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 30px;
  min-height: 100vh;
  background: #f5f6fa;
}

.form-container {
  width: 100%;
  max-width: 500px;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 12px;
  padding: 25px 30px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  font-family: 'Segoe UI', sans-serif;
  box-sizing: border-box;
}

h2 {
  text-align: center;
  margin-bottom: 25px;
  color: #333;
}

/* ---------- FORMA ---------- */
.form-group {
  margin-bottom: 18px;
  display: flex;
  flex-direction: column;
}

label {
  margin-bottom: 6px;
  font-weight: 600;
  color: #333;
}

input,
textarea {
  border: 1px solid #ccc;
  border-radius: 6px;
  padding: 10px;
  font-size: 15px;
  resize: none;
  transition:
    border-color 0.2s,
    box-shadow 0.2s;
}

input:focus,
textarea:focus {
  border-color: #007bff;
  box-shadow: 0 0 3px rgba(0, 123, 255, 0.4);
  outline: none;
}

/* ---------- DUGME ---------- */
button {
  width: 100%;
  padding: 12px;
  background-color: #007bff;
  border: none;
  color: white;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  font-size: 15px;
  transition: background 0.3s;
}

button:hover {
  background-color: #0056b3;
}

button:disabled {
  background-color: #cfd8e3;
  color: #6b7280;
  cursor: not-allowed;
  opacity: 0.9;
  transform: none;
  box-shadow: none;
  pointer-events: none;
}

/* ---------- GREŠKE ---------- */
.error {
  color: #d93025;
  font-size: 13px;
  margin-top: 4px;
}

/* ---------- SLIKA ---------- */
.image-group {
  text-align: center;
}

.product-image {
  width: 100%;
  max-width: 250px;
  height: auto;
  border-radius: 6px;
  border: 1px solid #ddd;
  margin-top: 8px;
}

/* ---------- USPEH ---------- */
.success {
  margin-top: 20px;
  text-align: center;
  color: #1e7e34;
  background: #d4edda;
  border: 1px solid #c3e6cb;
  border-radius: 6px;
  padding: 12px;
  font-weight: 500;
}

/* ---------- RESPONSIVE ---------- */
@media (max-width: 600px) {
  .form-container {
    padding: 20px;
    border-radius: 8px;
  }

  input,
  textarea {
    font-size: 14px;
  }

  button {
    font-size: 14px;
    padding: 10px;
  }

  h2 {
    font-size: 20px;
  }

  .product-image {
    max-width: 200px;
  }
}
</style>
