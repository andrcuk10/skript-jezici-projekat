import type { OrderQuery } from '@/types/order'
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

export default { getOrders }
