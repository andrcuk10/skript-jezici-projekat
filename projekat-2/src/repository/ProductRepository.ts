import type { Product } from '@/types/product'
import baseDomain from './Repository'

const resource = 'products'
const api = `${baseDomain}/${resource}`

function createProduct(payload: Product): Promise<Response> {
  return fetch(api, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export default { createProduct }
