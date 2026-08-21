import { defineStore } from 'pinia'
import { ref } from 'vue'

import { COLLAPSE_KEY } from '@/config'
import { i18n } from '@/i18n'
import type { Locale } from '@/i18n/locale'
import {
  applyDarkClass,
  loadDark,
  loadLocale,
  persistDark,
  persistLocale,
} from '@/utils/appearance'

export const useAppStore = defineStore('app', () => {
  const collapsed = ref(localStorage.getItem(COLLAPSE_KEY) === '1')
  const dark = ref(loadDark())
  const locale = ref<Locale>(loadLocale())

  const toggleCollapsed = () => {
    collapsed.value = !collapsed.value
    localStorage.setItem(COLLAPSE_KEY, collapsed.value ? '1' : '0')
  }

  const setDark = (value: boolean) => {
    dark.value = value
    persistDark(value)
    applyDarkClass(value)
  }

  const setLocale = (value: Locale) => {
    locale.value = value
    persistLocale(value)
    i18n.global.locale.value = value
  }

  return {
    collapsed,
    dark,
    locale,
    toggleCollapsed,
    setDark,
    setLocale,
  }
})
