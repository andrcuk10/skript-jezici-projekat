import type { SignUser } from '@/types/user'
import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

const nullUser: SignUser = {
  username: '',
  user_id: '',
}

export const useAuthStore = defineStore('authentication', () => {
  const user = ref<SignUser>(nullUser)

  const isAuthenticated = computed(() => user.value.user_id !== nullUser.user_id)

  // register, login, getUserInfo, isLoading, token

  function logout() {
    user.value = nullUser
  }

  return { user, isAuthenticated, logout }
})
