<script setup>
import { ref, onMounted } from 'vue'

const sections = ref([])
const menu = ref(null)
onMounted(() => {
  const body = document.querySelector('.post-content')
  if (!body) return
  let nodes = body.querySelectorAll('h1,h2,h3')
  // Imported research notes often use bold paragraph leads instead of headings.
  if (nodes.length < 2) nodes = body.querySelectorAll('p > strong:first-child')
  sections.value = Array.from(nodes, (node) => ({
    node,
    label: node.textContent.trim().replace(/[:：]$/, ''),
  })).filter(({ label }) => label.length > 1 && label.length < 65)
})
function jump(node) {
  menu.value.open = false
  node.scrollIntoView({ block: 'start' })
}
</script>
<template>
  <details v-if="sections.length > 1" ref="menu" class="toc" @keydown.esc="menu.open = false">
    <summary>☰　文章目录　{{ sections.length }}</summary>
    <div>
      <button v-for="({ node, label }, i) in sections" :key="i" @click="jump(node)">{{ label }}</button>
    </div>
  </details>
</template>
<style scoped>
.toc {
  position: sticky;
  top: var(--nav-height);
  z-index: 5;
  background: white;
  border-bottom: 1px solid var(--border);
  margin-bottom: 24px;
}
summary,
button {
  padding: 12px;
  color: var(--accent);
  cursor: pointer;
  font-size: 14px;
  list-style: none;
}
.toc div {
  position: absolute;
  width: 100%;
  background: white;
  max-height: 52vh;
  overflow: auto;
  box-shadow: var(--shadow-lg);
  border-radius: 0 0 12px 12px;
}
button {
  display: block;
  width: 100%;
  text-align: left;
  color: var(--text-primary);
}
button:hover {
  background: var(--bg-secondary);
}
</style>
