<!--
  [INPUT]: 依赖 @/content/projects 的 stageTone、Project
  [OUTPUT]: 组件，属性 project
  [POS]: components 中的项目状态标签。显示 status 原文；颜色由 stageTone 从原文推断。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <span class="status-tag" :class="`tone-${stageTone(project)}`">{{ project.status }}</span>
</template>
<script setup lang="ts">
import { stageTone, type Project } from '@/content/projects'
defineProps<{ project: Project }>()
</script>
