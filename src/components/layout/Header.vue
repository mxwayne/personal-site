<!--
  [INPUT]: 依赖 @/content/site 的 site
  [OUTPUT]: 组件，无属性
  [POS]: components/layout 中的全站页头，由 App.vue 引用。位于文章详情页时，"文章"导航项保持激活态。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <header class="site-header">
    <div class="site-header-inner page-shell">
      <RouterLink to="/" class="brand" :aria-label="`${site.name}，返回首页`">{{
        site.name
      }}</RouterLink>
      <nav class="site-nav" aria-label="主导航">
        <RouterLink to="/about">关于</RouterLink>
        <RouterLink to="/projects">项目</RouterLink>
        <RouterLink to="/photography">摄影</RouterLink>
        <RouterLink to="/writing" :class="{ 'router-link-active': $route.name === 'article' }"
          >文章</RouterLink
        >
        <RouterLink to="/contact">联系</RouterLink>
      </nav>
    </div>
  </header>
</template>
<script setup>
import { site } from '@/content/site'
</script>
