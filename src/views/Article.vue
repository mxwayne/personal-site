<template>
  <article v-if="post" class="reading-page">
    <RouterLink to="/writing" class="back-link">返回全部文章</RouterLink>
    <header class="article-heading">
      <h1>{{ post.title }}</h1>
      <p class="article-meta">
        <time :datetime="post.date">{{ formatDate(post.date) }}</time
        ><span>{{ post.category }}</span
        ><span>约 {{ post.readingMinutes }} 分钟</span>
      </p>
    </header>
    <nav v-if="post.headings.length > 1" class="article-toc" aria-label="文章目录">
      <h2>本文目录</h2>
      <ol>
        <li v-for="heading in post.headings" :key="heading.id">
          <a :href="`#${encodeURIComponent(heading.id)}`">{{ heading.text }}</a>
        </li>
      </ol>
    </nav>
    <!-- Build-time repository Markdown only; raw HTML disabled in scripts/blog-content.js. -->
    <!-- eslint-disable vue/no-v-html -->
    <div class="prose" v-html="post.html"></div>
    <!-- eslint-enable vue/no-v-html -->
    <footer class="article-footer">
      <p>写于 {{ formatDate(post.date) }} · {{ site.name }}</p>
      <RouterLink to="/writing">继续阅读其他文章</RouterLink>
    </footer>
  </article>
  <NotFound v-else />
</template>
<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { findPost, formatDate } from '@/content/posts'
import { site } from '@/content/site'
import NotFound from '@/views/NotFound.vue'
const route = useRoute()
const post = computed(() => findPost(route.params.slug))
</script>
