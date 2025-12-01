import type { Product } from '@/types/product'
import baseDomain from './Repository'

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

function getProducts(): Promise<Response> {
  return fetch(api, {
    method: 'GET',
  })
}

function getProduct(id: string): Promise<Response> {
  return fetch(`${api}/${id}`, {
    method: 'GET',
  })
}

export default { createProduct, getProducts, getProduct }
