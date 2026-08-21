<template>
  <div class="login">
    <div class="login-actions">
      <AppearanceActions />
    </div>
    <el-card class="login-card">
      <h1 class="login-card__title">{{ t('app.title') }}</h1>
      <el-form ref="formRef" :model="form" :rules="rules" @submit.prevent="onSubmit">
        <el-form-item prop="user">
          <el-input
            v-model="form.user"
            :placeholder="t('login.user')"
            :prefix-icon="User"
          />
        </el-form-item>
        <el-form-item prop="pwd">
          <el-input
            v-model="form.pwd"
            type="password"
            show-password
            :placeholder="t('login.pwd')"
            :prefix-icon="Lock"
            @keyup.enter="onSubmit"
          />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" class="login-card__submit" native-type="submit" :loading="loading">
            {{ t('login.submit') }}
          </el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { Lock, User } from '@element-plus/icons-vue'
import type { FormInstance, FormRules } from 'element-plus'
import { computed, reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute, useRouter } from 'vue-router'

import AppearanceActions from '@/components/appearance-actions.vue'
import { useUserStore } from '@/store/module/user'

const { t } = useI18n()
const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const formRef = ref<FormInstance>()
const loading = ref(false)
const form = reactive({
  user: '',
  pwd: '',
})

const rules = computed<FormRules>(() => ({
  user: [{ required: true, message: `${t('login.required')}${t('login.user')}`, trigger: 'blur' }],
  pwd: [{ required: true, message: `${t('login.required')}${t('login.pwd')}`, trigger: 'blur' }],
}))

const onSubmit = async () => {
  const valid = await formRef.value?.validate().catch(() => false)
  if (!valid) {
    return
  }
  loading.value = true
  try {
    userStore.login(form.user, form.pwd)
    const redirect = route.query.redirect
    const target = typeof redirect === 'string' && redirect.startsWith('/') ? redirect : '/'
    await router.replace(target)
  } finally {
    loading.value = false
  }
}
</script>

<style scoped lang="scss">
.login {
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--el-bg-color-page);
}

.login-actions {
  position: absolute;
  top: 1rem;
  right: 1rem;
  z-index: 1;
}

.login-card {
  width: min(22rem, 92%);

  &__title {
    margin: 0 0 1.5rem;
    text-align: center;
    font-size: 1.5rem;
  }

  &__submit {
    width: 100%;
  }
}
</style>
