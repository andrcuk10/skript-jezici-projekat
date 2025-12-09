import { defineStore } from 'pinia'
import type { ProductDto, Product, ProductQuery } from '@/types/product'
import { RepositoryFactory } from '@/repository/RepositoryFactory'
import type { APIErrorCommon } from '@/types/errorApi'
import { ref } from 'vue'
import type { ProductListingPage } from '@/types/reponseApi'
import { useAuthStore } from './authentication'

const authStore = useAuthStore()

export const useProductStore = defineStore('product', () => {
  const ProductRepository = RepositoryFactory.products
  const products = ref<ProductDto[]>([])
  const total = ref<number>(0)
  const page = ref<number>(1)
  const limit = ref<number>(10)
  const selectedProducts = ref<string | null>(null)

  const changePage = (newPage: number) => {
    page.value = newPage
  }

  const allProducts = async () => {
    if (selectedProducts.value !== 'all') {
      page.value = 1

      try {
        await getProducts()
      } catch (e) {
        throw e
      }
    }
    setProductsToAll()
  }

  const setProductsToAll = () => {
    selectedProducts.value = 'all'
  }

  const mineProducts = async () => {
    if (selectedProducts.value !== 'mine' && authStore.isAuthenticated) {
      page.value = 1
      const params: ProductQuery = {
        creator: authStore.user.user_id,
      }

      try {
        await getProducts(params)
      } catch (e) {
        throw e
      }
    }
    selectedProducts.value = 'mine'
  }

  const userProducts = async (user_id: string) => {
    if (selectedProducts.value !== null) {
      page.value = 1
      const params: ProductQuery = {
        creator: user_id,
      }

      try {
        await getProducts(params)
      } catch (error) {
        throw error
      }
    }

    selectedProducts.value = null
  }

  async function saveProduct(product: Product, token: string | null) {
    try {
      const response = await ProductRepository.createProduct(product, token)

      if (!response.ok) {
        const errorResult: APIErrorCommon = await response.json()

        throw errorResult
      }

      await response.json()
    } catch (error) {
      throw error
    }
  }

  async function getProducts(params?: ProductQuery) {
    try {
      const preparedParams: ProductQuery = {
        ...params,
        limit: limit.value,
        page: page.value,
      }
      const response = await ProductRepository.getProducts(preparedParams)

      if (!response.ok) {
        const errorResult: APIErrorCommon = await response.json()

        throw errorResult
      }

      if (params?.page) {
        page.value = params.page
      }

      const result: ProductListingPage = await response.json()
      products.value = result.products
      total.value = result.total
    } catch (error) {
      throw error
    }
  }

  return {
    products,
    total,
    page,
    limit,
    selectedProducts,
    saveProduct,
    getProducts,
    changePage,
    allProducts,
    mineProducts,
    userProducts,
    setProductsToAll,
  }
})
