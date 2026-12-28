import messages from '@intlify/unplugin-vue-i18n/messages'
import { createApp } from 'vue'
import { createI18n } from 'vue-i18n'
import App from './App.vue'

import './assets/app.scss'

const STORAGE_KEY = 'centralcorp-installer-locale'
const SUPPORTED_LOCALES = ['en', 'fr', 'es', 'de', 'ru']

function resolveInitialLocale(): string {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY)
    if (saved && SUPPORTED_LOCALES.includes(saved)) {
      return saved
    }
  } catch {
    // ignore storage errors
  }
  return 'en'
}

const initialLocale = resolveInitialLocale()
document.documentElement.lang = initialLocale

const i18n = createI18n({
  legacy: false,
  locale: initialLocale,
  fallbackLocale: 'en',
  messages,
})

createApp(App).use(i18n).mount('#app')
