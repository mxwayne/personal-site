<!--
  [INPUT]: 依赖 @/content/site 的 site
  [OUTPUT]: 组件，无属性
  [POS]: components/layout 中的全站页脚，由 App.vue 引用。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <footer class="site-footer page-shell">
    <p>© {{ new Date().getFullYear() }} {{ site.name }}</p>
    <div class="footer-links">
      <RouterLink to="/contact">联系我</RouterLink>
      <a :href="site.github" target="_blank" rel="noopener noreferrer">GitHub</a>
      <RouterLink to="/writing">文章归档</RouterLink>
    </div>
  </footer>
</template>
<script setup>
import { site } from '@/content/site'
</script>
