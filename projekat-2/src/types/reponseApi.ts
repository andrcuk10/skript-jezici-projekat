import type { ProductDto } from './product'

export type LoginRes = {
  failed: false
  token: string
}

export type UserCreationRes = {
  failed: false
  user_id: string
}

export type NewProductRes = {
  failed: false
  product_id: string
}

export type ProductListingPage = {
  products: ProductDto[]
  total: number
}

export type GetProductRes = {
  failed: false
  product: ProductDto
}
