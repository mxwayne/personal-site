<template>
  <ul class="project-list">
    <li v-for="project in items" :id="project.id" :key="project.id" class="project-item">
      <div class="project-copy">
        <component :is="`h${headingLevel}`">
          <RouterLink v-if="project.writing" :to="project.writing">{{ project.name }}</RouterLink>
          <template v-else>{{ project.name }}</template>
        </component>
        <p>{{ project.description }}</p>
        <p class="project-details">{{ project.stack.join(' · ') }}</p>
        <div class="project-links">
          <span class="project-status">{{ project.status }}</span>
          <a v-if="project.github" :href="project.github" target="_blank" rel="noopener noreferrer"
            >GitHub<span class="sr-only">（新窗口打开）</span></a
          >
          <a
            v-if="project.website"
            :href="project.website"
            target="_blank"
            rel="noopener noreferrer"
            >访问网站<span class="sr-only">（新窗口打开）</span></a
          >
          <RouterLink v-if="project.writing" :to="project.writing">阅读记录</RouterLink>
        </div>
      </div>
      <figure v-if="project.cover" class="project-cover">
        <img
          :src="project.cover"
          :alt="project.coverAlt || project.name"
          :width="project.coverWidth"
          :height="project.coverHeight"
          loading="lazy"
          decoding="async"
        />
        <figcaption v-if="project.coverCaption">{{ project.coverCaption }}</figcaption>
      </figure>
    </li>
  </ul>
</template>
<script setup lang="ts">
import type { Project } from '@/content/projects'
withDefaults(defineProps<{ items: Project[]; headingLevel?: 2 | 3 }>(), { headingLevel: 2 })
</script>
