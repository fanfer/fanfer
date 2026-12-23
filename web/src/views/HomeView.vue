<script setup>
import { computed, ref, inject, onMounted } from 'vue'
import PostCard from '../components/PostCard.vue'
import site from '../data/site.js'

const posts = ref(inject('__ssrData', null)?.posts || [])
const status = ref('加载中…')
const limit = ref(9)
const filter = ref('')
const topics = computed(() => {
  const counts = new Map()
  for (const p of posts.value) {
    for (const tag of p.tags || []) counts.set(tag, (counts.get(tag) || 0) + 1)
  }
  return [...counts]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([tag]) => tag)
})
const filtered = computed(() =>
  posts.value.filter((p) => !filter.value || p.tags?.includes(filter.value)),
)
function selectTopic(topic) {
  filter.value = topic
  limit.value = 9
}

onMounted(async () => {
  if (posts.value.length) return
  try {
    posts.value = (await (await fetch('/data.json')).json()).posts
    status.value = '还没有文章'
  } catch {
    status.value = '文章加载失败，请刷新重试'
  }
})
</script>

<template>
  <div class="container home">
    <section class="landscape">
      <p>{{ site.subtitle }}</p>
      <h1>{{ site.title }}<span>.</span></h1>
      <div>记录 AI 系统、工程实践与论文阅读。</div>
      <a :href="site.github" target="_blank" rel="noopener">GitHub ↗</a>
    </section>
    <section>
      <div class="feed-header">
        <h2>
          最新文章 <small>{{ filtered.length }}</small>
        </h2>
        <div class="topics">
          <button
            v-for="topic in ['', ...topics]"
            :key="topic"
            :aria-pressed="filter === topic"
            @click="selectTopic(topic)"
          >
            {{ topic || '全部' }}
          </button>
        </div>
      </div>
      <p v-if="!posts.length">{{ status }}</p>
      <div class="post-stream">
        <PostCard v-for="p in filtered.slice(0, limit)" :key="p.permalink" :post="p" />
      </div>
      <button v-if="filtered.length > limit" class="more" @click="limit += 9">加载更多 ↓</button>
    </section>
  </div>
</template>
