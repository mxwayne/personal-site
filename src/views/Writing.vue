<!--
  [INPUT]: 依赖 PostList；依赖 @/content/posts 的 posts
  [OUTPUT]: 路由页面 /writing
  [POS]: views 中的文章归档。在标题、摘要、标签与正文纯文本中搜索；筛选写入 ?q= 与 ?category=；结果按年份分组。静态 HTML 含完整归档，激活后再读取查询参数。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <div class="page-shell content-page">
    <header class="page-heading">
      <h1>文章</h1>
      <p>从想法到实现，记录项目里的取舍，也留下摄影与创作中的思考。</p>
    </header>
    <div class="blog-controls">
      <label class="search-field"
        ><span>搜索文章</span
        ><input
          :value="query"
          type="search"
          placeholder="标题、内容或标签"
          @input="setFilters($event.target.value, category)"
      /></label>
      <div class="filter-group" aria-label="文章分类">
        <button
          v-for="item in categories"
          :key="item"
          :aria-pressed="category === item"
          @click="setFilters(query, item)"
        >
          {{ item }}
        </button>
      </div>
    </div>
    <div class="archive-status">
      <p class="results-count" role="status">{{ filtered.length }} 篇文章</p>
      <button
        v-if="filtered.length && (query || category !== '全部')"
        class="reset-filters"
        @click="resetFilters"
      >
        清除筛选
      </button>
    </div>
    <div v-if="filtered.length">
      <section
        v-for="group in years"
        :key="group.year"
        class="archive-year"
        :aria-labelledby="`year-${group.year}`"
      >
        <h2 :id="`year-${group.year}`">{{ group.year }}</h2>
        <PostList :items="group.items" :heading-level="3" />
      </section>
    </div>
    <div v-else class="empty-state">
      <h2>没有找到相关文章</h2>
      <p>换个关键词，或查看全部文章。</p>
      <button class="button" @click="resetFilters">清除筛选</button>
    </div>
  </div>
</template>
<script setup>
import { computed, ref, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { posts } from '@/content/posts'
import PostList from '@/components/blog/PostList.vue'
const route = useRoute()
const router = useRouter()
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
const years = computed(() => {
  const groups = new Map()
  for (const post of filtered.value) {
    const year = post.date.slice(0, 4)
    if (!groups.has(year)) groups.set(year, { year, items: [] })
    groups.get(year).items.push(post)
  }
  return [...groups.values()]
})
const readFilters = () => {
  query.value = typeof route.query.q === 'string' ? route.query.q : ''
  category.value = categories.includes(route.query.category) ? route.query.category : '全部'
}
// Static HTML contains the full archive; restore query state after hydration.
onMounted(readFilters)
watch(() => route.query, readFilters)
const setFilters = (value, selected) => {
  query.value = value
  category.value = selected
  router.replace({
    query: {
      ...route.query,
      q: value || undefined,
      category: selected === '全部' ? undefined : selected,
    },
  })
}
const resetFilters = () => setFilters('', '全部')
</script>
