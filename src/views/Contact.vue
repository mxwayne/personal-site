<template>
  <div class="page-shell content-page contact-page">
    <header class="page-heading">
      <h1>保持联系</h1>
      <p>聊聊摄影、设计、编程，或分享一个有趣的想法。</p>
    </header>
    <p class="contact-intro">欢迎给我写信。</p>
    <a class="contact-email" :href="`mailto:${site.email}`">{{ site.email }}</a>
    <section class="contact-social" aria-labelledby="social-title">
      <h2 id="social-title">也可以在这里找到我</h2>
      <ul class="social-links">
        <li v-for="link in site.social" :key="link.name">
          <a :href="link.url" target="_blank" rel="noopener noreferrer"
            >{{ link.name }}<span class="sr-only">（新窗口打开）</span></a
          >
        </li>
      </ul>
    </section>
  </div>
</template>
<script setup>
import { site } from '@/content/site'
</script>
