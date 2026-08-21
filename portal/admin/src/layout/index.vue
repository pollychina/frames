<template>
  <div class="layout">
    <AppAside />
    <div class="layout-right">
      <AppHeader />
      <main class="layout-main">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import AppAside from '@/layout/components/aside.vue'
import AppHeader from '@/layout/components/header.vue'
</script>

<style scoped lang="scss">
.layout {
  display: flex;
  height: 100%;
  width: 100%;
  overflow: hidden;
  background: var(--el-bg-color-page);
}

.layout-right {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  height: 100%;
}

.layout-main {
  flex: 1;
  min-height: 0;
  overflow: auto;
  padding: 0.1rem;
}
</style>
