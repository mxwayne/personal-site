<!--
  [INPUT]: 依赖 @/content/site 的 site
  [OUTPUT]: 路由页面 /contact
  [POS]: views 中的联系页。邮箱与社交链接取自 site.ts。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <div class="page-shell content-page contact-page">
    <header class="page-heading">
      <h1>保持联系</h1>
      <p>聊聊产品构建、AI 工具，或分享一个值得动手实现的想法。</p>
    </header>
    <p class="contact-intro">项目反馈、工具交流，或一起探索一个想法，都欢迎写信。</p>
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
