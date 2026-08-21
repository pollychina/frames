<template>
  <div class="appearance-actions">
    <el-switch
      :model-value="app.dark"
      inline-prompt
      :active-icon="Moon"
      :inactive-icon="Sunny"
      :title="t('header.theme')"
      @change="onThemeChange"
    />
    <el-dropdown trigger="click" @command="onLocaleCommand">
      <span class="locale-trigger" :title="t('header.language')">
        <span>{{ localeLabel }}</span>
        <el-icon><ArrowDown /></el-icon>
      </span>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item
            v-for="item in localeOptions"
            :key="item.value"
            :command="item.value"
            :disabled="item.value === app.locale"
          >
            {{ item.label }}
          </el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup lang="ts">
import { ArrowDown, Moon, Sunny } from '@element-plus/icons-vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

import { LOCALE_LABELS, SUPPORTED_LOCALES, type Locale } from '@/i18n/locale'
import { useAppStore } from '@/store/module/app'

const { t } = useI18n()
const app = useAppStore()

const localeOptions = SUPPORTED_LOCALES.map((value) => ({
  value,
  label: LOCALE_LABELS[value],
}))

const localeLabel = computed(() => LOCALE_LABELS[app.locale])

const onThemeChange = (value: string | number | boolean) => {
  app.setDark(Boolean(value))
}

const onLocaleCommand = (command: string | number | object) => {
  if (command === 'zh-CN' || command === 'en-US') {
    app.setLocale(command as Locale)
  }
}
</script>

<style scoped lang="scss">
.appearance-actions {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.locale-trigger {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  cursor: pointer;
  color: var(--el-text-color-primary);
  outline: none;
  white-space: nowrap;
  font-size: 0.875rem;
}
</style>
