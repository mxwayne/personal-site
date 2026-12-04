<!--
  [INPUT]: 依赖 MediaGallery；依赖 @/content/photography.json
  [OUTPUT]: 路由页面 /photography
  [POS]: views 中的摄影页。把 photos 交给 MediaGallery，本文件不含交互逻辑。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <div class="page-shell content-page">
    <header class="page-heading">
      <h1>摄影</h1>
      <p>自然、城市，以及日常里值得停留的瞬间。</p>
    </header>
    <MediaGallery :items="photography.photos" label="摄影作品" />
  </div>
</template>
<script setup>
import MediaGallery from '@/components/MediaGallery.vue'
import photography from '@/content/photography.json'
</script>
