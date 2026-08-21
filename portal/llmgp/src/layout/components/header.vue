<template>
  <header class="layout-header">
    <div class="layout-header__left">
      <AppBreadcrumb />
    </div>
    <div class="layout-header__right">
      <AppearanceActions />
      <el-dropdown trigger="click" @command="onCommand">
        <span class="user-trigger">
          <el-icon><User /></el-icon>
          <span class="user-trigger__name">{{ user.displayName }}</span>
          <el-icon><ArrowDown /></el-icon>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item disabled>{{ user.profile?.user }}</el-dropdown-item>
            <el-dropdown-item command="logout" divided>
              {{ t('header.logout') }}
            </el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </header>
</template>

<script setup lang="ts">
import { ArrowDown, User } from '@element-plus/icons-vue'
import { ElMessageBox } from 'element-plus'
import { useI18n } from 'vue-i18n'
import { useRouter } from 'vue-router'

import AppBreadcrumb from '@/layout/components/breadcrumb.vue'
import AppearanceActions from '@/components/appearance-actions.vue'
import { useUserStore } from '@/store/module/user'

const { t } = useI18n()
const router = useRouter()
const user = useUserStore()

const onCommand = async (command: string | number | object) => {
  if (command !== 'logout') {
    return
  }
  try {
    await ElMessageBox.confirm(t('header.logoutConfirm'), t('header.logout'), {
      type: 'warning',
    })
  } catch {
    return
  }
  user.logout()
  await router.push({ name: 'Login' })
}
</script>

<style scoped lang="scss">
.layout-header {
  height: var(--header-height);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding: 0 1rem;
  border-bottom: 1px solid var(--el-border-color-light);
  background: var(--el-bg-color);
  flex-shrink: 0;
  box-sizing: border-box;
}

.layout-header__left {
  min-width: 0;
  flex: 1;
  overflow: hidden;
}

.layout-header__right {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  flex-shrink: 0;
}

.user-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  cursor: pointer;
  color: var(--el-text-color-primary);
  outline: none;

  &__name {
    max-width: 10rem;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
}
</style>
