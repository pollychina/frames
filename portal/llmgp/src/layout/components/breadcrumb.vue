<template>
  <el-breadcrumb separator="/">
    <el-breadcrumb-item v-for="item in crumbs" :key="item.path" :to="item.to">
      {{ item.title }}
    </el-breadcrumb-item>
  </el-breadcrumb>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, type RouteLocationRaw } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

interface Crumb {
  path: string
  title: string
  to?: RouteLocationRaw
}

const crumbs = computed<Crumb[]>(() => {
  const matched = route.matched.filter((r) => r.meta.titleKey)
  return matched.map((r, index) => {
    const title = t(r.meta.titleKey as string)
    const isLast = index === matched.length - 1
    const redirect = r.redirect
    const to = isLast
      ? undefined
      : typeof redirect === 'string'
        ? redirect
        : { path: r.path }
    return {
      path: r.path,
      title,
      to,
    }
  })
})
</script>
