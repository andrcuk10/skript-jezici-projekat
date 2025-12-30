import type { OrderDto } from './order'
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

export type NewOrderRes = {
  failed: false
  order: {
    order_id: string
    product_title: string
    product_value: number
    product_quantity: number
    created_at: Date
  }
}

export type OrdersListingPage = {
  orders: OrderDto[]
  total: number
}

export type DeleteProductRes = {
  failed: false
}

export type UpdateProductRes = {
  failed: false
}
