<script setup>
import { ref, computed, onMounted, onUnmounted, inject } from 'vue'

const shown = ref(false)
const dialog = ref(null)
const input = ref(null)
const query = ref('')
const posts = ref(inject('__ssrData', null)?.posts || [])
const status = ref('')
const results = computed(() => {
  const q = query.value.trim().toLowerCase()
  return posts.value.filter((p) =>
    [p.title, p.description, ...(p.tags || []), ...(p.categories || [])]
      .join(' ')
      .toLowerCase()
      .includes(q),
  )
})
async function open() {
  shown.value = true
  dialog.value.showModal()
  input.value.focus()
  if (posts.value.length) return
  status.value = '正在加载文章…'
  try {
    posts.value = (await (await fetch('/data.json')).json()).posts
    status.value = ''
  } catch {
    status.value = '加载失败，请关闭后重试'
  }
}
function shortcut(e) {
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault()
    open()
  }
}
onMounted(() => window.addEventListener('keydown', shortcut))
onUnmounted(() => window.removeEventListener('keydown', shortcut))
</script>

<template>
  <button class="search-btn" aria-label="搜索文章" @click="open">
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="10" cy="10" r="7" />
      <path d="m15 15 6 6" /></svg
    ><span>搜索 <kbd>⌘ K</kbd></span>
  </button>
  <dialog ref="dialog" aria-label="搜索文章" @click.self="dialog.close()">
    <div class="query">
      <input
        ref="input"
        v-model="query"
        type="search"
        placeholder="搜索标题、摘要、标签或分类"
        aria-label="搜索文章"
        @keydown.enter="!$event.isComposing && dialog.querySelector('a')?.click()"
      />
      <button aria-label="关闭" @click="dialog.close()">×</button>
    </div>
    <div v-if="shown" class="matches">
      <p>
        {{ status || (results.length ? results.length + ' 篇文章' : '没有匹配的文章，换个关键词试试') }}
      </p>
      <a v-for="p in results" :key="p.permalink" :href="p.permalink"
        >{{ p.title }} <small>{{ p.tags?.[0] }}</small></a
      >
    </div>
  </dialog>
</template>
