<script setup lang="ts">
import { useAuthStore } from '@/stores/authentication'
import { onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useToast } from 'vue-toastification'

const scrolledNav = ref(false)
const mobile = ref(false)
const mobileNav = ref(false)
const windowWidth = ref(0)

const route = useRoute()
const router = useRouter()
const toast = useToast()
const authStore = useAuthStore()

watch(
  () => route.name,
  (newRoute, oldRoute) => {
    if (newRoute !== oldRoute) {
      mobileNav.value = false
    }
  },
)

function toggleMobileNav() {
  mobileNav.value = !mobileNav.value
}

function checkWindow() {
  windowWidth.value = window.innerWidth
  if (windowWidth.value <= 750) {
    mobile.value = true
  } else {
    mobile.value = false
    mobileNav.value = false
  }
}

function scrollNav() {
  const scrollPosition = window.scrollY
  if (scrollPosition > 50) {
    scrolledNav.value = true
  } else {
    scrolledNav.value = false
  }
}

function logout() {
  authStore.logout()

  toast.success(`Logged out`)
  router.push({ name: 'home' })
}

onMounted(() => {
  window.addEventListener('resize', checkWindow)
  window.addEventListener('scroll', scrollNav)
  checkWindow()
})
</script>

<template>
  <header :class="{ 'scrolled-nav': scrolledNav }">
    <nav>
      <div class="branding">
        <img src="@/assets/croped.png" alt="Branding Logo" />
      </div>

      <ul v-show="!mobile" class="navigation">
        <li><RouterLink class="link" :to="{ name: 'home' }">Home</RouterLink></li>
        <li><RouterLink class="link" :to="{ name: 'newProduct' }">New</RouterLink></li>
        <li><RouterLink class="link" :to="{ name: 'products' }">Products</RouterLink></li>
        <template v-if="authStore.isAuthenticated">
          <li><RouterLink class="link" :to="{ name: 'myProfile' }">My Profile</RouterLink></li>
          <li>
            <span class="username"
              >Welcome, <strong>{{ authStore.user.username }}</strong></span
            >
          </li>

          <li><button class="logout" @click="logout">Logout</button></li>
        </template>
        <template v-else>
          <li><RouterLink class="link" :to="{ name: 'login' }">Login</RouterLink></li>
          <li><RouterLink class="link" :to="{ name: 'register' }">Register</RouterLink></li>
        </template>
      </ul>

      <div class="icon">
        <i
          @click="toggleMobileNav"
          class="fa-solid fa-bars"
          v-show="mobile"
          :class="{ 'icon-active': mobileNav }"
        ></i>
      </div>

      <Transition name="mobile-nav">
        <ul class="dropdown-nav" v-show="mobileNav">
          <li><RouterLink class="link" :to="{ name: 'home' }">Home</RouterLink></li>
          <li><RouterLink class="link" :to="{ name: 'newProduct' }">New</RouterLink></li>
          <li><RouterLink class="link" :to="{ name: 'products' }">Products</RouterLink></li>

          <template v-if="authStore.isAuthenticated">
            <li><RouterLink class="link" :to="{ name: 'myProfile' }">My Profile</RouterLink></li>
            <li>
              <span class="username link"
                >Welcome, <strong>{{ authStore.user.username }}</strong></span
              >
            </li>

            <li><button class="logout" @click="logout">Logout</button></li>
          </template>
          <template v-else>
            <li><RouterLink class="link" :to="{ name: 'login' }">Login</RouterLink></li>
            <li><RouterLink class="link" :to="{ name: 'register' }">Register</RouterLink></li>
          </template>
        </ul>
      </Transition>
    </nav>
  </header>
</template>

<style scoped>
header {
  background-color: #ffffff;
  width: 100%;
  position: fixed;
  z-index: 99;
  color: #0f2f63;
  transition: 0.5s ease all;
}

nav {
  position: relative;
  display: flex;
  flex-direction: row;
  padding: 12px 0;
  transition: 0.5s ease all;
  width: 90%;
  margin: 0 auto;
}

ul,
.link {
  font-weight: 500;
  color: #0f2f63;
  list-style: none;
  text-decoration: none;
}

li {
  text-transform: uppercase;
  padding: 16px;
  margin-left: 16px;
}

.link {
  font-size: 14px;
  transition: 0.5s ease all;
  padding-bottom: 4px;
  border-bottom: 1px solid transparent;
}

.link:hover {
  color: #102863;
  border-color: #102863;
}

.username {
  text-transform: none;
}

.logout {
  padding: 8px;
  cursor: pointer;
  border-radius: 5px;
  border-color: transparent;
  background-color: #ff5757;
  text-transform: uppercase;
  color: #ffffff;
}

.logout:hover {
  background-color: #ff3131;
}

.branding {
  display: flex;
  align-items: center;
}

.branding img {
  width: 100px;
  transition: 0.5s ease all;
}

.navigation {
  display: flex;
  align-items: center;
  flex: 1;
  justify-content: flex-end;
}

.icon {
  display: flex;
  align-items: center;
  position: absolute;
  top: 0;
  right: 24px;
  height: 100%;
}

.icon i {
  cursor: pointer;
  font-size: 24px;
  transition: 0.8s ease all;
}

.icon-active {
  transform: rotate(180deg);
}

.dropdown-nav {
  display: flex;
  flex-direction: column;
  position: fixed;
  width: 100%;
  max-width: 250px;
  height: 100%;
  background-color: #0f2f63;
  top: 0;
  left: 0;
}

.dropdown-nav li {
  margin-left: 0;
}

.dropdown-nav .link {
  color: #ffffff;
}

.scrolled-nav {
  box-shadow:
    rgba(0, 0, 0, 0.16) 0px 10px 36px 0px,
    rgba(0, 0, 0, 0.06) 0px 0px 0px 1px;
  background-color: #ffffff;
}

.scrolled-nav nav {
  padding: 8px 0;
}

.scrolled-nav nav .branding img {
  width: 75px;
  /* box-shadow:
    rgba(0, 0, 0, 0.16) 0px 10px 36px 0px,
    rgba(0, 0, 0, 0.06) 0px 0px 0px 1px; */
}

.mobile-nav-enter-active,
.mobile-nav-leave-active {
  transition: 1s ease all;
}

.mobile-nav-enter-from,
.mobile-nav-leave-to {
  transform: translateX(-250px);
}

.mobile-nav-enter-to {
  transform: translateX(0);
}

@media (min-width: 1140px) {
  nav {
    max-width: 1140px;
  }
}
</style>
