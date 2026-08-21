<template>
  <div class="page-card">
    <h2 class="page-card__title">{{ title }}</h2>
    <p class="page-card__hint">{{ t('common.placeholder') }}</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'

const { t } = useI18n()
const route = useRoute()

const title = computed(() => (route.meta.titleKey ? t(route.meta.titleKey) : ''))
</script>

<style scoped lang="scss">
.page-card__title {
  margin: 0 0 0.5rem;
  font-size: 1.125rem;
  font-weight: 600;
}

.page-card__hint {
  margin: 0;
  color: var(--el-text-color-secondary);
}
</style>
