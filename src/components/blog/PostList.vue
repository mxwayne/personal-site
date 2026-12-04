<!--
  [INPUT]: 依赖 @/content/posts 的 articlePath、formatDate
  [OUTPUT]: 组件，属性 items、headingLevel
  [POS]: components/blog 中的文章列表。headingLevel 让调用方保持标题层级：首页与归档页传 3。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <ol class="post-list">
    <li v-for="post in items" :key="post.slug">
      <RouterLink :to="articlePath(post)" class="post-link">
        <div class="post-meta">
          <time :datetime="post.date">{{ formatDate(post.date) }}</time
          ><span>{{ post.category }}</span>
        </div>
        <div class="post-summary">
          <component :is="`h${headingLevel}`">{{ post.title }}</component>
          <p>{{ post.summary }}</p>
        </div>
        <span class="post-read">阅读文章<span aria-hidden="true"> ↗</span></span>
      </RouterLink>
    </li>
  </ol>
</template>
<script setup>
import { articlePath, formatDate } from '@/content/posts'
defineProps({
  items: { type: Array, required: true },
  headingLevel: { type: Number, default: 2 },
})
</script>
