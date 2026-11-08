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
