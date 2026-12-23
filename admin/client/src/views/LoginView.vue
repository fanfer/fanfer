<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { ElMessage } from 'element-plus'

const router = useRouter()
const auth = useAuthStore()
const form = ref({ username: '', password: '' })
const loading = ref(false)

async function handleLogin() {
  if (loading.value) return
  if (!form.value.username || !form.value.password) {
    ElMessage.warning('请输入用户名和密码')
    return
  }
  loading.value = true
  try {
    await auth.login(form.value.username, form.value.password)
    router.push('/')
  } catch (err) {
    ElMessage.error(err.response?.status === 401 ? '用户名或密码错误' : '登录失败，请稍后重试')
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="admin-login-page">
    <el-card class="admin-login-card" shadow="never">
      <template #header>
        <div class="login-brand">
          <i class="brand-mark"></i>
          <div>
            <h1>fanfer Studio</h1>
            <p>登录个人创作工作台</p>
          </div>
        </div>
      </template>
      <el-form @submit.prevent="handleLogin">
        <el-form-item>
          <el-input v-model="form.username" autocomplete="username" placeholder="用户名" prefix-icon="User" size="large" />
        </el-form-item>
        <el-form-item>
          <el-input v-model="form.password" type="password" autocomplete="current-password" placeholder="密码" prefix-icon="Lock" size="large" show-password />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" :loading="loading" class="login-submit" size="large" native-type="submit">登录</el-button>
        </el-form-item>
      </el-form>
      <a href="/">← 返回博客</a>
    </el-card>
  </div>
</template>
