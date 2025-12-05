import type { Product, ProductQuery } from '@/types/product'
import baseDomain from './Repository'
import { buildQuery } from '@/utils/queryBuilder'

const resource = 'products'
const api = `${baseDomain}/${resource}`

function createProduct(payload: Product, token: string | null): Promise<Response> {
  return fetch(api, {
    method: 'POST',
    body: JSON.stringify(payload),
    // OBAVEZNO MORA DA IMA CONTENT TYPE: JSON!!!!!!
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  })
}

function getProducts(params?: ProductQuery): Promise<Response> {
  let url = api

  if (params) {
    const queryString = buildQuery(params)
    url += '?' + queryString
  }

  return fetch(url, {
    method: 'GET',
  })
}

function getProduct(id: string): Promise<Response> {
  return fetch(`${api}/${id}`, {
    method: 'GET',
  })
}

export default { createProduct, getProducts, getProduct }
