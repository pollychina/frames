import type { Router } from 'vue-router'

import { useUserStore } from '@/store/module/user'

export function setupGuard(router: Router) {
  router.beforeEach((to) => {
    const user = useUserStore()

    if (to.meta.public) {
      if (user.isLoggedIn && to.name === 'Login') {
        return { path: '/' }
      }
      return true
    }

    if (!user.isLoggedIn) {
      return { name: 'Login', query: { redirect: to.fullPath } }
    }

    return true
  })
}
