import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/authentication'

const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/RegisterView.vue'),
  },
  {
    path: '/products',
    name: 'products',
    component: () => import('@/views/ProductsView.vue'),
  },
  {
    path: '/products/:id',
    name: 'product',
    component: () => import('@/views/ProductView.vue'),
  },
  {
    path: '/new-product',
    name: 'newProduct',
    component: () => import('@/views/CreateProductView.vue'),
  },
  {
    path: '/myProfile',
    name: 'myProfile',
    component: () => import('@/views/MyProfileView.vue'),
    beforeEnter: () => {
      const authStore = useAuthStore()

      if(!authStore.isAuthenticated) {
        return { name: 'login' }
      }
    }
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
