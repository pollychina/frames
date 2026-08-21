<template>
  <aside class="layout-aside" :class="{ 'is-collapsed': app.collapsed }">
    <div class="aside-header" :class="{ 'is-collapsed': app.collapsed }">
      <div v-show="!app.collapsed" class="logo">
        <el-icon class="logo__icon"><Monitor /></el-icon>
        <span class="logo__text">{{ t('app.title') }}</span>
      </div>
      <el-icon class="collapse-btn" @click="app.toggleCollapsed">
        <Expand v-if="app.collapsed" />
        <Fold v-else />
      </el-icon>
    </div>

    <el-scrollbar class="aside-menu">
      <el-menu
        :default-active="active"
        :collapse="app.collapsed"
        :collapse-transition="false"
        router
        unique-opened
      >
        <el-sub-menu v-for="item in menus" :key="item.path" :index="menuIndex(item)">
          <template #title>
            <el-icon v-if="item.meta?.icon">
              <component :is="item.meta.icon" />
            </el-icon>
            <span>{{ item.meta?.titleKey ? t(item.meta.titleKey) : item.path }}</span>
          </template>
          <el-menu-item
            v-for="child in visibleChildren(item)"
            :key="child.path"
            :index="joinPath(item.path, child.path)"
          >
            <span>{{ child.meta?.titleKey ? t(child.meta.titleKey) : child.path }}</span>
          </el-menu-item>
        </el-sub-menu>
      </el-menu>
    </el-scrollbar>
  </aside>
</template>

<script setup lang="ts">
import { Expand, Fold, Monitor } from '@element-plus/icons-vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, type RouteRecordRaw } from 'vue-router'

import { adminRoutes } from '@/router/module/admin'
import { useAppStore } from '@/store/module/app'

const { t } = useI18n()
const route = useRoute()
const app = useAppStore()

const menus = computed(() => adminRoutes.filter((r) => !r.meta?.hidden))

const active = computed(() => route.path)

const visibleChildren = (item: RouteRecordRaw) =>
  (item.children ?? []).filter((child) => !child.meta?.hidden)

const joinPath = (parent: string, child: string) => {
  const parts = [parent, child].filter(Boolean)
  return `/${parts.join('/')}`
}

const menuIndex = (item: RouteRecordRaw) => item.meta?.titleKey || item.path
</script>

<style scoped lang="scss">
.layout-aside {
  display: flex;
  flex-direction: column;
  width: var(--aside-width);
  height: 100%;
  background: var(--el-bg-color);
  border-right: 1px solid var(--el-border-color-light);
  transition: width 0.2s ease;
  flex-shrink: 0;
  overflow: hidden;

  &.is-collapsed {
    width: var(--aside-collapsed-width);
  }
}

.aside-header {
  height: var(--header-height);
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0 0.75rem;
  border-bottom: 1px solid var(--el-border-color-light);
  box-sizing: border-box;
  flex-shrink: 0;

  &.is-collapsed {
    justify-content: center;
    padding: 0;
  }
}

.logo {
  flex: 1;
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  overflow: hidden;

  &__icon {
    font-size: 1.25rem;
    color: var(--el-color-primary);
    flex-shrink: 0;
  }

  &__text {
    font-size: 1rem;
    font-weight: 600;
    letter-spacing: 0.04em;
    white-space: nowrap;
  }
}

.collapse-btn {
  font-size: 1.125rem;
  cursor: pointer;
  padding: 0.25rem;
  color: var(--el-text-color-regular);
  flex-shrink: 0;

  &:hover {
    color: var(--el-color-primary);
  }
}

.aside-menu {
  flex: 1;
  min-height: 0;

  :deep(.el-menu) {
    border-right: none;
  }

  :deep(.el-menu--collapse) {
    width: 100%;
  }
}
</style>
