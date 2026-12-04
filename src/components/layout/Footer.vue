<!--
  [INPUT]: 依赖 @/content/site 的 site；依赖 vite.config.ts 注入的 import.meta.env.BUILD_YEAR
  [OUTPUT]: 组件，无属性
  [POS]: components/layout 中的全站页脚，由 App.vue 引用。年份先渲染构建年份，激活后换成访问年份：预渲染与激活的首次渲染一致，跨年后不必重新构建也显示当年。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <footer class="site-footer page-shell">
    <p>© {{ year }} {{ site.name }}</p>
    <div class="footer-links">
      <RouterLink to="/contact">联系我</RouterLink>
      <a :href="site.github" target="_blank" rel="noopener noreferrer">GitHub</a>
      <RouterLink to="/writing">文章归档</RouterLink>
    </div>
  </footer>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import { site } from '@/content/site'
const year = ref(import.meta.env.BUILD_YEAR)
onMounted(() => (year.value = new Date().getFullYear()))
</script>
