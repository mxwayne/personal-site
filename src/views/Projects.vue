<template>
  <div class="page-shell content-page">
    <header class="page-heading">
      <h1>项目</h1>
      <p>从工作里的重复步骤，到生活里的小需求。这些是我正在构建的工具，以及一路留下的创作记录。</p>
    </header>
    <ProjectList :items="projects" />
    <section class="project-gallery" aria-labelledby="studies-title">
      <h2 id="studies-title">Blender 作品记录</h2>
      <p>课程练习与独立创作分别标注，点击作品查看图片或视频。</p>
      <MediaGallery :items="studies" label="创作作品" filter-key="kind" />
    </section>
  </div>
</template>
<script setup>
import ProjectList from '@/components/ProjectList.vue'
import MediaGallery from '@/components/MediaGallery.vue'
import { projects } from '@/content/projects'
import studies from '@/content/visual-studies.json'
</script>
