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
