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
import { onErrorCaptured, ref } from 'vue'
import { RouterView } from 'vue-router'
import Header from '@/components/layout/Header.vue'
import Footer from '@/components/layout/Footer.vue'
const pageError = ref(false)
const reload = () => window.location.reload()
onErrorCaptured(() => {
  pageError.value = true
  return false
})
</script>
