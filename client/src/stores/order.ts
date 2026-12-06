import { RepositoryFactory } from '@/repository/RepositoryFactory'
import type { APIErrorCommon } from '@/types/errorApi'
import type { CreateOrderDto, OrderDto, OrderQuery } from '@/types/order'
import type { OrdersListingPage } from '@/types/reponseApi'
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useOrderStore = defineStore('order', () => {
  const OrderRepository = RepositoryFactory.orders
  const orders = ref<OrderDto[]>([])
  const total = ref<number>(0)
  const limit = ref<number>(10)
  const page = ref<number>(1)

  async function getOrders(user_id: string, token: string | null) {
    try {
      const params: OrderQuery = {
        limit: limit.value,
        page: page.value,
      }
      const response = await OrderRepository.getOrders(user_id, token, params)

      if (!response.ok) {
        const errorResult: APIErrorCommon = await response.json()

        throw errorResult
      }

      const result: OrdersListingPage = await response.json()
      total.value = result.total
      orders.value = result.orders
    } catch (error) {
      throw error
    }
  }

  async function createOrder(order: CreateOrderDto) {
    try {
      const response = await OrderRepository.createOrder(order)

      if (!response.ok) {
        const errorResult: APIErrorCommon = await response.json()

        throw errorResult
      }

      await response.json()
    } catch (error) {
      throw error
    }
  }

  function changePage(newPage: number) {
    page.value = newPage
  }

  function logout() {
    page.value = 1
    orders.value = []
    total.value = 0
    limit.value = 10
  }

  return {
    orders,
    total,
    limit,
    page,
    getOrders,
    changePage,
    createOrder,
    logout,
  }
})
