import { defineStore } from 'pinia'
import type { Product } from '@/types/product'
import { RepositoryFactory } from '@/repository/RepositoryFactory'
import type { APIErrorCommon } from '@/types/errorApi'

export const useProductStore = defineStore('product', () => {
  const ProductRepository = RepositoryFactory.products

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

  return { saveProduct }
})
