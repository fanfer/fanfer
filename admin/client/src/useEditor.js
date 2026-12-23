import { computed, ref, onMounted, onUnmounted } from 'vue'
import { onBeforeRouteLeave, onBeforeRouteUpdate } from 'vue-router'

export function useEditor(form, content, save) {
  const snapshot = () => JSON.stringify([form.value, content.value])
  const saved = ref(snapshot())
  const dirty = computed(() => saved.value !== snapshot())
  const confirmLeave = () => !dirty.value || window.confirm('有未保存的修改，确定离开吗？')
  onBeforeRouteLeave(confirmLeave)
  onBeforeRouteUpdate(confirmLeave)

  function beforeUnload(event) {
    if (!dirty.value) return
    event.preventDefault()
    event.returnValue = true
  }
  function shortcut(event) {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 's') {
      event.preventDefault()
      if (dirty.value) save()
    }
  }
  onMounted(() => {
    window.addEventListener('beforeunload', beforeUnload)
    window.addEventListener('keydown', shortcut)
  })
  onUnmounted(() => {
    window.removeEventListener('beforeunload', beforeUnload)
    window.removeEventListener('keydown', shortcut)
  })
  return { saved, dirty, snapshot }
}
