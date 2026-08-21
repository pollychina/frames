import { defineStore } from 'pinia'
import { computed, ref } from 'vue'

import { TOKEN_KEY, USER_KEY } from '@/config'

export interface UserProfile {
  user: string
  name: string
}

function loadProfile(): UserProfile | null {
  const raw = localStorage.getItem(USER_KEY)
  if (!raw) {
    return null
  }
  try {
    return JSON.parse(raw) as UserProfile
  } catch {
    localStorage.removeItem(USER_KEY)
    return null
  }
}

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem(TOKEN_KEY) || '')
  const profile = ref<UserProfile | null>(loadProfile())

  const isLoggedIn = computed(() => Boolean(token.value))
  const displayName = computed(() => profile.value?.name || profile.value?.user || '')

  const login = (user: string, _pwd: string) => {
    token.value = 'dev-token'
    profile.value = { user, name: user }
    localStorage.setItem(TOKEN_KEY, token.value)
    localStorage.setItem(USER_KEY, JSON.stringify(profile.value))
  }

  const logout = () => {
    token.value = ''
    profile.value = null
    localStorage.removeItem(TOKEN_KEY)
    localStorage.removeItem(USER_KEY)
  }

  return {
    token,
    profile,
    isLoggedIn,
    displayName,
    login,
    logout,
  }
})
