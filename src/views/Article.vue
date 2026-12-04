<!--
  [INPUT]: 依赖 @/content/posts、@/content/site；依赖 NotFound 作为兜底
  [OUTPUT]: 路由页面 /writing/:slug
  [POS]: views 中的文章详情。v-html 只渲染构建期仓库 Markdown。h2 多于一个时显示目录。底部链接到相邻的较新与较早文章。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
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
      <RouterLink to="/writing">返回文章归档</RouterLink>
      <nav v-if="adjacent.length" class="article-next" aria-label="继续阅读">
        <h2>继续阅读</h2>
        <ul>
          <li v-for="item in adjacent" :key="item.post.slug">
            <RouterLink :to="articlePath(item.post)">
              <span>{{ item.label }} · {{ formatDate(item.post.date) }}</span>
              <strong>{{ item.post.title }}</strong>
            </RouterLink>
          </li>
        </ul>
      </nav>
    </footer>
  </article>
  <NotFound v-else />
</template>
<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { posts, findPost, formatDate, articlePath } from '@/content/posts'
import { site } from '@/content/site'
import NotFound from '@/views/NotFound.vue'
const route = useRoute()
const post = computed(() => findPost(route.params.slug))
const adjacent = computed(() => {
  const index = posts.findIndex(item => item.slug === post.value?.slug)
  if (index < 0) return []
  return [
    { label: '较新的文章', post: posts[index - 1] },
    { label: '较早的文章', post: posts[index + 1] },
  ].filter(item => item.post)
})
</script>
