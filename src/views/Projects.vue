<!--
  [INPUT]: 依赖 ProjectCard、MediaGallery；依赖 @/content/projects、visual-studies.json
  [OUTPUT]: 路由页面 /projects
  [POS]: views 中的项目页。按 projectGroups 分组，筛选写入 ?group=。静态 HTML 列出全部分组，激活后再读取查询参数。Blender 作品区只在"全部"与"创作记录"下显示。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <div class="page-shell content-page">
    <header class="page-heading">
      <h1>项目</h1>
      <p>从工作里的重复步骤，到生活里的小需求。这些是我正在构建的工具，以及一路留下的创作记录。</p>
    </header>
    <div class="filter-group project-filter" role="group" aria-label="按分组筛选项目">
      <button
        v-for="option in options"
        :key="option.id"
        :aria-pressed="selected === option.id"
        @click="select(option.id)"
      >
        {{ option.title }}<span class="filter-count">{{ option.count }}</span>
      </button>
    </div>
    <section
      v-for="group in visibleGroups"
      :key="group.id"
      class="project-group"
      :aria-labelledby="group.id"
    >
      <h2 :id="group.id">{{ group.title }}</h2>
      <p>{{ group.description }}</p>
      <ul class="project-grid">
        <li v-for="project in group.items" :key="project.id">
          <ProjectCard :project="project" />
        </li>
      </ul>
    </section>
    <section
      v-if="selected === 'all' || selected === 'creative'"
      class="project-gallery"
      aria-labelledby="studies-title"
    >
      <h2 id="studies-title">Blender 作品记录</h2>
      <p>课程练习与独立创作分别标注，点击作品查看图片或视频。</p>
      <MediaGallery :items="studies" label="创作作品" filter-key="kind" />
    </section>
  </div>
</template>
<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProjectCard from '@/components/ProjectCard.vue'
import MediaGallery from '@/components/MediaGallery.vue'
import { projects, projectGroups } from '@/content/projects'
import studies from '@/content/visual-studies.json'

const route = useRoute()
const router = useRouter()
const groups = projectGroups.map(group => ({
  ...group,
  items: projects.filter(project => project.group === group.id),
}))
const options = [
  { id: 'all', title: '全部', count: projects.length },
  ...groups.map(group => ({ id: group.id, title: group.title, count: group.items.length })),
]
const selected = ref('all')
const visibleGroups = computed(() =>
  selected.value === 'all' ? groups : groups.filter(group => group.id === selected.value)
)

// Static HTML lists every group; restore ?group= after hydration.
const readGroup = () => {
  const value = route.query.group
  selected.value = options.some(option => option.id === value) ? value : 'all'
}
onMounted(readGroup)
watch(() => route.query.group, readGroup)

const select = id => {
  selected.value = id
  router.replace({ query: { ...route.query, group: id === 'all' ? undefined : id }, hash: '' })
}
</script>
