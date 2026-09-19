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
