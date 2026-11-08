<template>
  <ul class="feature-collage">
    <li v-for="{ size, project } in collage" :key="project.id" :class="`feature-${size}`">
      <RouterLink
        :to="project.writing || `/projects#${project.id}`"
        class="feature-card"
        :class="size === 'small' && `tone-${stackTone(project)}`"
      >
        <ProjectCover v-if="size === 'large'" :project="project" />
        <span v-else class="feature-initial" aria-hidden="true">{{ projectInitial(project) }}</span>
        <div class="feature-body">
          <div><StatusTag :project="project" /></div>
          <h3>{{ project.name }}</h3>
          <p>{{ project.description }}</p>
          <span class="feature-stack">{{ project.stack.join(' · ') }}</span>
        </div>
      </RouterLink>
    </li>
  </ul>
</template>
<script setup lang="ts">
import { computed } from 'vue'
import ProjectCover from '@/components/ProjectCover.vue'
import StatusTag from '@/components/StatusTag.vue'
import { projectInitial, stackTone, type Project } from '@/content/projects'
const props = defineProps<{ items: Project[] }>()

// Large / small / small / large: screenshots fill the large slots when available.
const pattern = ['large', 'small', 'small', 'large'] as const
const collage = computed(() => {
  const pool = props.items.slice(0, pattern.length)
  return pattern.slice(0, pool.length).map(size => {
    const index = pool.findIndex(project => Boolean(project.cover) === (size === 'large'))
    return { size, project: pool.splice(Math.max(index, 0), 1)[0] }
  })
})
</script>
