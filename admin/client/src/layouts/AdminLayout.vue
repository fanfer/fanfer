<script setup>
import { ref, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const auth = useAuthStore()
const isCollapse = ref(false)
const drawer = ref(false)
const route = useRoute()
watch(
  () => route.fullPath,
  () => {
    drawer.value = false
  },
)
function toggle() {
  if (window.matchMedia('(max-width: 860px)').matches) drawer.value = !drawer.value
  else isCollapse.value = !isCollapse.value
}

async function handleLogout() {
  if (await router.push('/login')) return
  auth.logout()
}

const menuItems = [
  { path: '/', icon: 'DataBoard', label: '工作台' },
  { path: '/posts', icon: 'Document', label: '文章管理' },
  { path: '/drafts', icon: 'EditPen', label: '草稿管理' },
  { path: '/pdf-upload', icon: 'DocumentCopy', label: 'PDF 导入' },
  { path: '/latex-upload', icon: 'Notebook', label: 'LaTeX 导入' },
  { path: '/pages', icon: 'Notebook', label: '页面管理' },
  { path: '/categories-tags', icon: 'PriceTag', label: '分类/标签' },
  { path: '/links', icon: 'Link', label: '友链管理' },
  { path: '/creativity', icon: 'MagicStick', label: '技术栈' },
  { path: '/uploads', icon: 'Picture', label: '图片管理' },
  { path: '/comments', icon: 'ChatDotSquare', label: '评论管理' },
  { path: '/config', icon: 'Setting', label: '站点配置' },
  { path: '/deploy', icon: 'Upload', label: '部署' },
]
</script>

<template>
  <el-container class="admin-shell" @keydown.esc="drawer = false">
    <button v-if="drawer" class="scrim" aria-label="关闭菜单" @click="drawer = false"></button>
    <el-aside
      :width="isCollapse && !drawer ? '64px' : '228px'"
      class="admin-aside"
      :class="{ visible: drawer }"
    >
      <router-link class="admin-brand" to="/">
        <i class="brand-mark"></i><span v-if="!isCollapse || drawer">fanfer <small>Studio</small></span>
      </router-link>
      <el-menu
        :default-active="'/' + route.path.split('/')[1]"
        :collapse="isCollapse && !drawer"
        router
        :collapse-transition="false"
      >
        <template v-for="(item, i) in menuItems" :key="item.path">
          <li v-if="(!isCollapse || drawer) && [1, 5, 10].includes(i)" class="menu-label">
            {{ i === 1 ? '写作' : i === 5 ? '内容与资源' : '站点' }}
          </li>
          <el-menu-item :index="item.path" @click="drawer = false">
            <el-icon><component :is="item.icon" /></el-icon>
            <template #title>{{ item.label }}</template>
          </el-menu-item>
        </template>
      </el-menu>
    </el-aside>
    <el-container>
      <el-header class="admin-topbar">
        <button class="admin-collapse" aria-label="切换菜单" @click="toggle">
          <el-icon><Expand v-if="isCollapse" /><Fold v-else /></el-icon>
        </button>
        <div class="admin-userbar">
          <a href="/" target="_blank" rel="noopener">查看博客 ↗</a>
          <span>{{ auth.username }}</span>
          <el-button text @click="handleLogout">退出</el-button>
        </div>
      </el-header>
      <el-main class="admin-main">
        <router-view :key="route.path" />
      </el-main>
    </el-container>
  </el-container>
</template>
