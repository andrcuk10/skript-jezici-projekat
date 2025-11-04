import { createApp } from 'vue'
import { createPinia } from 'pinia'
import '@/assets/styles.css'
import Toast, { POSITION } from 'vue-toastification'
import type { PluginOptions } from 'vue-toastification'
import 'vue-toastification/dist/index.css'

import App from './App.vue'
import router from './router'

const app = createApp(App)

const options: PluginOptions = {
  position: POSITION.BOTTOM_RIGHT,
  timeout: 3000,
}

app.use(createPinia())
app.use(router)
app.use(Toast, options)

app.mount('#app')
