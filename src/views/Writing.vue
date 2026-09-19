<template>
  <div class="page-shell content-page">
    <header class="page-heading">
      <h1>文章</h1>
      <p>摄影心得、开发记录，以及在探索中留下的思考。</p>
    </header>
    <div class="blog-controls">
      <label class="search-field"
        ><span>搜索文章</span><input v-model="query" type="search" placeholder="标题、内容或标签"
      /></label>
      <div class="filter-group" aria-label="文章分类">
        <button
          v-for="item in categories"
          :key="item"
          :aria-pressed="category === item"
          @click="category = item"
        >
          {{ item }}
        </button>
      </div>
    </div>
    <p class="results-count" role="status">{{ filtered.length }} 篇文章</p>
    <PostList v-if="filtered.length" :items="filtered" />
    <div v-else class="empty-state">
      <h2>没有找到相关文章</h2>
      <p>换个关键词，或查看全部文章。</p>
      <button class="button" @click="resetFilters">清除筛选</button>
    </div>
  </div>
</template>
<script setup>
import { computed, ref } from 'vue'
import { posts } from '@/content/posts'
import PostList from '@/components/blog/PostList.vue'
const query = ref('')
const category = ref('全部')
const categories = ['全部', ...new Set(posts.map(post => post.category))]
const filtered = computed(() =>
  posts.filter(
    post =>
      (category.value === '全部' || post.category === category.value) &&
      `${post.title} ${post.summary} ${post.tags.join(' ')} ${post.html.replace(/<[^>]*>/g, ' ')}`
        .toLowerCase()
        .includes(query.value.trim().toLowerCase())
  )
)
const resetFilters = () => {
  query.value = ''
  category.value = '全部'
}
</script>
