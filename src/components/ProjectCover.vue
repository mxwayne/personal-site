<!--
  [INPUT]: 依赖 @/content/projects 的 projectInitial、stackTone、Project
  [OUTPUT]: 组件，属性 project、eager
  [POS]: components 中的项目封面。有 cover 时输出带宽高的 img；无 cover 时输出装饰性生成封面，颜色取自 stackTone。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <figure v-if="project.cover" class="project-cover">
    <img
      :src="project.cover"
      :alt="project.coverAlt || project.name"
      :width="project.coverWidth"
      :height="project.coverHeight"
      :loading="eager ? 'eager' : 'lazy'"
      decoding="async"
    />
  </figure>
  <!-- Decorative stand-in when there is no screenshot; the card already names the project. -->
  <div
    v-else
    class="project-cover project-cover-generated"
    :class="`tone-${stackTone(project)}`"
    aria-hidden="true"
  >
    <span class="cover-initial">{{ projectInitial(project) }}</span>
    <span class="cover-stack">{{ project.stack.slice(0, 3).join(' · ') }}</span>
  </div>
</template>
<script setup lang="ts">
import { projectInitial, stackTone, type Project } from '@/content/projects'
defineProps<{ project: Project; eager?: boolean }>()
</script>
