<script setup>
import { ref } from 'vue'
import { assetUrl } from '../utils/assets.js'
defineProps({ post: { type: Object, required: true } })
const failed = ref(false)
</script>

<template>
  <a class="post-card" :href="post.permalink">
    <div class="cover">
      <img
        v-if="post.cover && !failed"
        :src="assetUrl(post.cover)"
        alt=""
        loading="lazy"
        @error="failed = true"
      />
    </div>
    <div class="card-copy">
      <div class="byline">
        <strong>{{ post.tags?.[0] || post.categories?.[0] || '随笔' }}</strong>
        {{ post.date?.slice(0, 10) }} · {{ post.readTime }} 分钟
      </div>
      <h2>{{ post.title }}</h2>
      <p>{{ post.description || post.tags?.join(' · ') }}</p>
    </div>
  </a>
</template>
