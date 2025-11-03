import ProductRepository from './ProductRepository'

export const RepositoryFactory = {
  products: ProductRepository,
}

// export const RepositoryFactory = {
//   get: (name: string) => repositories[name],
// }
