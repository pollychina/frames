import { createApp } from 'vue'
import ElementPlus from 'element-plus'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'

import App from '@/App.vue'
import { i18n } from '@/i18n'
import { setupGuard } from '@/router/guard'
import { router } from '@/router'
import { pinia } from '@/store'
import { applyDarkClass, loadDark } from '@/utils/appearance'
import '@/assets/style/index.scss'

applyDarkClass(loadDark())

const app = createApp(App)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.use(pinia)
setupGuard(router)
app.use(i18n)
app.use(router)
app.use(ElementPlus)
app.mount('#app')
