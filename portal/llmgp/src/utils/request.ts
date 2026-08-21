import axios, { type AxiosResponse } from 'axios'
import { ElMessage } from 'element-plus'

import { useUserStore } from '@/store/module/user'

export const request = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '',
  timeout: 15000,
})

request.interceptors.request.use((config) => {
  const user = useUserStore()
  if (user.token) {
    config.headers.Authorization = `Bearer ${user.token}`
  }
  return config
})

request.interceptors.response.use(
  (resp: AxiosResponse<{ code?: number; msg?: string; err?: string; data?: unknown }>) => {
    const body = resp.data
    if (body && typeof body === 'object' && typeof body.code === 'number') {
      if (body.code === 200) {
        resp.data = body.data as typeof resp.data
        return resp
      }
      ElMessage.error(body.msg || body.err || 'request failed')
      return Promise.reject(body)
    }
    return resp
  },
  async (err: { response?: { status?: number; data?: { msg?: string } }; message?: string }) => {
    if (err.response?.status === 401) {
      const user = useUserStore()
      user.logout()
      const { router } = await import('@/router')
      const current = router.currentRoute.value
      if (current.name !== 'Login') {
        await router.push({ name: 'Login', query: { redirect: current.fullPath } })
      }
    }
    const msg = err.response?.data?.msg || err.message || 'request failed'
    ElMessage.error(msg)
    return Promise.reject(err)
  },
)
