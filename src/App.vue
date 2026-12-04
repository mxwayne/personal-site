<!--
  [INPUT]: 依赖 vue-router 的 RouterView、useRoute、useRouter；依赖 components/layout 的 Header、Footer
  [OUTPUT]: 根组件，属性 initialLoadError
  [POS]: 全站外壳：跳转链接、页头、main、页脚。路由分块加载失败或子组件抛错时，显示重新加载提示。每次路径变化后，把焦点移到 #main-content。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <a class="skip-link" href="#main-content">跳到主要内容</a>
  <Header />
  <main id="main-content" tabindex="-1">
    <div v-if="pageError" class="page-shell empty-state" role="alert">
      <h1>页面暂时无法加载</h1>
      <p>请检查网络连接，然后重新加载页面。</p>
      <button class="button" @click="reload">重新加载</button>
    </div>
    <RouterView v-else v-slot="{ Component }">
      <component :is="Component" :key="$route.path" />
    </RouterView>
  </main>
  <Footer />
</template>
<script setup>
import { nextTick, onErrorCaptured, onUnmounted, ref, watch } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'
import Header from '@/components/layout/Header.vue'
import Footer from '@/components/layout/Footer.vue'
const props = defineProps({ initialLoadError: Boolean })
const pageError = ref(props.initialLoadError)
const route = useRoute()
const router = useRouter()
let retryPath = ''
const reload = () => window.location.assign(retryPath || window.location.href)
const stopErrorListener = router.onError((_error, to) => {
  retryPath = to.fullPath
  pageError.value = true
  nextTick(() => document.getElementById('main-content')?.focus({ preventScroll: true }))
})
onUnmounted(stopErrorListener)
watch(
  () => route.path,
  async () => {
    pageError.value = false
    retryPath = ''
    await nextTick()
    document.getElementById('main-content')?.focus({ preventScroll: true })
  },
  { flush: 'post' }
)
onErrorCaptured(() => {
  pageError.value = true
  return false
})
</script>
