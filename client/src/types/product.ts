type Product = {
  title: string
  description?: string
  price: number
  quantity: number
  image_url: string
}

type PartialProduct = Partial<Product>

type ProductDto = Product & {
  product_id: string
  creator: {
    user_id: string

    username: string
  }
  created_at: string
  updated_at: string
}

export type ProductQuery = {
  limit?: number
  page?: number
  creator?: string
  older_first?: boolean
}

export type { Product, ProductDto, PartialProduct }
