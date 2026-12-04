<!--
  [INPUT]: 依赖 ProjectCover、StatusTag；依赖 @/content/projects 的 Project 类型
  [OUTPUT]: 组件，属性 project
  [POS]: components 中项目页的卡片。article 的 id 等于项目 id，是 /projects#id 的锚点目标。外链在新窗口打开。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <article :id="project.id" class="project-card">
    <ProjectCover :project="project" />
    <div class="project-card-body">
      <div class="project-card-meta">
        <StatusTag :project="project" />
        <span v-if="project.coverCaption">{{ project.coverCaption }}</span>
      </div>
      <h3>
        <RouterLink v-if="project.writing" :to="project.writing">{{ project.name }}</RouterLink>
        <template v-else>{{ project.name }}</template>
      </h3>
      <p>{{ project.description }}</p>
      <p class="project-stack">{{ project.stack.join(' · ') }}</p>
      <div v-if="project.github || project.website || project.writing" class="project-links">
        <a v-if="project.github" :href="project.github" target="_blank" rel="noopener noreferrer"
          >GitHub<span class="sr-only">（新窗口打开）</span></a
        >
        <a v-if="project.website" :href="project.website" target="_blank" rel="noopener noreferrer"
          >访问网站<span class="sr-only">（新窗口打开）</span></a
        >
        <RouterLink v-if="project.writing" :to="project.writing">阅读记录</RouterLink>
      </div>
    </div>
  </article>
</template>
<script setup lang="ts">
import ProjectCover from '@/components/ProjectCover.vue'
import StatusTag from '@/components/StatusTag.vue'
import type { Project } from '@/content/projects'
defineProps<{ project: Project }>()
</script>
