// Request body for creating an order - the server decides the buyer (from the JWT) and the price
export type CreateOrderDto = {
  product_id: string
  quantity: number
}

export type BaseOrderDto = {
  value: number
  quantity: number
  user_id: string
  product_id: string
}

export type OrderDto = BaseOrderDto & {
  order_id: string
  created_at: string
  updated_at: string
}

export type OrderQuery = {
  limit?: number
  page?: number
}
