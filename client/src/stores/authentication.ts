import type { SignUser, UserCreationReq, UserLogin } from '@/types/user'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { RepositoryFactory } from '@/repository/RepositoryFactory'
import type { LoginRes } from '@/types/reponseApi'
import type { APIErrorCommon } from '@/types/errorApi'
import { useOrderStore } from './order'
import { useProductStore } from './product'

const nullUser: SignUser = {
  username: '',
  user_id: '',
}

export const useAuthStore = defineStore('authentication', () => {
  const orderStore = useOrderStore()
  const productStore = useProductStore()
  const user = ref<SignUser>(nullUser)

  const userRepository = RepositoryFactory.users

  const isAuthenticated = computed(() => user.value.user_id !== nullUser.user_id)

  // register, login, getUserInfo, isLoading, token

  async function login(user: UserLogin) {
    try {
      const response = await userRepository.userLogin(user)

      if (!response.ok) {
        const errorResult: APIErrorCommon = await response.json()

        throw errorResult
      }

      const result: LoginRes = await response.json()

      localStorage.setItem('token', result.token)

      getUserInfo()
    } catch (error) {
      throw error
    }
  }

  async function register(user: UserCreationReq) {
    try {
      await userRepository.userRegister(user)
    } catch (error) {
      throw error
    }
  }

  type Payload = {
    user_id: string
    username: string
    iat: number
  }

  function getUserInfo() {
    const token = localStorage.getItem('token')

    if (!token) return

    const payload = token.split('.')[1]

    if (typeof payload === 'string') {
      const stringInfo = base64URLdecode(payload)

      const userInfo: Payload = JSON.parse(stringInfo)

      const setUser: SignUser = { user_id: userInfo.user_id, username: userInfo.username }
      user.value = setUser
    }
  }

  function base64URLdecode(str: string) {
    // Replace URL-safe characters back to standard Base64 characters
    const base64Encoded = str.replace(/-/g, '+').replace(/_/g, '/')

    // Add padding if necessary for atob()
    // atob() requires padding for correct decoding, even if it was omitted in Base64URL
    const padding = str.length % 4 === 0 ? '' : '='.repeat(4 - (str.length % 4))
    const base64WithPadding = base64Encoded + padding

    // Decode the Base64 string
    const decodedString = atob(base64WithPadding)

    // Handle potential multi-byte characters if the original data was UTF-8
    // This converts the decoded binary string to a proper UTF-8 string
    return decodeURIComponent(escape(decodedString))
  }

  function logout() {
    user.value = nullUser

    orderStore.logout()
    productStore.logout()

    localStorage.removeItem('token')
  }

  return { user, isAuthenticated, getUserInfo, logout, login, register }
})
