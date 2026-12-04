<!--
  [INPUT]: 依赖 @/content/site 的 site
  [OUTPUT]: 路由页面 /about
  [POS]: views 中的关于页。全部文案取自 site.ts，本文件只负责排版。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <div class="page-shell content-page">
    <header class="page-heading">
      <h1>关于我</h1>
      <p>{{ site.direction }}</p>
    </header>
    <div class="about-layout">
      <figure class="about-portrait">
        <img :src="site.portrait" :alt="`${site.name} 的个人照片`" width="1024" height="1024" />
        <figcaption>{{ site.name }} · {{ site.location }}</figcaption>
      </figure>
      <div class="about-copy prose">
        <h2>你好，我是 {{ site.name }}。</h2>
        <p v-for="paragraph in site.bio" :key="paragraph">{{ paragraph }}</p>
        <h2>关注的方向</h2>
        <ul>
          <li v-for="focus in site.focus" :key="focus">{{ focus }}</li>
        </ul>
        <h2>我使用的工具</h2>
        <dl class="skills-list">
          <template v-for="skill in site.skills" :key="skill.label"
            ><dt>{{ skill.label }}</dt>
            <dd>{{ skill.tools.join(' / ') }}</dd></template
          >
        </dl>
        <h2>工作之外</h2>
        <p>{{ site.interests.join('、') }}，组成了我的日常。</p>
        <RouterLink id="contact" to="/contact">保持联系</RouterLink>
      </div>
    </div>
  </div>
</template>
<script setup>
import { site } from '@/content/site'
</script>
