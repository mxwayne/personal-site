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
