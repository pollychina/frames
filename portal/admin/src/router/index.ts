import { createRouter, createWebHistory } from 'vue-router'

import Layout from '@/layout/index.vue'
import { adminRoutes } from '@/router/module/admin'

export const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/views/login/index.vue'),
      meta: { public: true, titleKey: 'login.title' },
    },
    {
      path: '/',
      component: Layout,
      redirect: '/gateway/api',
      children: adminRoutes,
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: '/',
    },
  ],
})
