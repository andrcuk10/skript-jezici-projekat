import type { CreateOrderDto, OrderQuery } from '@/types/order'
import baseDomain from './Repository'
import { buildQuery } from '@/utils/queryBuilder'

const resource = 'orders'
const api = `${baseDomain}/${resource}`

function getOrders(user_id: string, token: string | null, params?: OrderQuery): Promise<Response> {
  let url = `${api}/${user_id}`

  if (params) {
    const queryString = buildQuery(params)
    url += '?' + queryString
  }

  return fetch(url, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  })
}

function createOrder(order: CreateOrderDto): Promise<Response> {
  const token = localStorage.getItem('token')
  return fetch(api, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
    body: JSON.stringify(order),
  })
}

export default { getOrders, createOrder }
