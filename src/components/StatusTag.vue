<template>
  <span class="status-tag" :class="`tone-${stageTone(project)}`">{{ project.status }}</span>
</template>
<script setup lang="ts">
import { stageTone, type Project } from '@/content/projects'
defineProps<{ project: Project }>()
</script>
