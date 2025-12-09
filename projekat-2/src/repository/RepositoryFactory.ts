import OrderRepository from './OrderRepository'
import ProductRepository from './ProductRepository'
import UserRepository from './UserRepository'

export const RepositoryFactory = {
  products: ProductRepository,
  users: UserRepository,
  orders: OrderRepository,
}

// export const RepositoryFactory = {
//   get: (name: string) => repositories[name],
// }
