<!--
  [INPUT]: 依赖 FeaturedProjects、PostList；依赖 @/content 的 posts、site、projects、photography.json
  [OUTPUT]: 路由页面 /
  [POS]: views 中的首页：自我介绍、"最近在做"、精选项目、最近两篇文章、两张精选摄影。精选项目取 featured 为 true 的项目。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <div class="page-shell">
    <section class="home-intro">
      <div class="intro-copy">
        <h1>
          我是 {{ site.name }}，<br /><span
            v-for="line in site.introduction"
            :key="line"
            class="intro-line"
            >{{ line }}</span
          >
        </h1>
        <p>{{ site.direction }}<br />这里收藏我的作品，也记录探索中的想法。</p>
        <div class="action-row">
          <a :href="site.github" target="_blank" rel="noopener noreferrer"
            >GitHub<span class="sr-only">（新窗口打开）</span></a
          >
          <a :href="`mailto:${site.email}`">Email</a>
          <RouterLink to="/about">关于我</RouterLink>
        </div>
        <div v-if="nowProject" class="now-line">
          <span class="now-label">最近在做</span>
          <span
            ><RouterLink :to="`/projects#${nowProject.id}`">{{ nowProject.name }}</RouterLink
            >：{{ site.now.text }}</span
          >
        </div>
      </div>
      <figure class="home-photo">
        <img
          :src="photography.hero"
          alt="Early Morning Blues，凌晨的城市摄影"
          width="1200"
          height="800"
          fetchpriority="high"
        />
        <figcaption><span>Early Morning Blues</span><span>凌晨四点，城市还没醒</span></figcaption>
      </figure>
    </section>
    <section class="home-section" aria-labelledby="projects-title">
      <div class="section-heading">
        <h2 id="projects-title">精选项目</h2>
        <RouterLink to="/projects">全部项目</RouterLink>
      </div>
      <FeaturedProjects :items="projects.filter(project => project.featured)" />
    </section>
    <section class="home-section" aria-labelledby="recent-title">
      <div class="section-heading">
        <h2 id="recent-title">最近写下的</h2>
        <RouterLink to="/writing">全部文章</RouterLink>
      </div>
      <PostList :items="posts.slice(0, 2)" :heading-level="3" />
    </section>
    <section class="home-section" aria-labelledby="photos-title">
      <div class="section-heading">
        <h2 id="photos-title">光影片刻</h2>
        <RouterLink to="/photography">全部摄影</RouterLink>
      </div>
      <div class="featured-works">
        <RouterLink v-for="photo in featuredPhotos" :key="photo.id" to="/photography">
          <img :src="photo.image" :alt="photo.title" width="800" height="600" loading="lazy" />
          <h3>{{ photo.title }}</h3>
          <p>{{ photo.category }}</p>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
<script setup>
import FeaturedProjects from '@/components/FeaturedProjects.vue'
import PostList from '@/components/blog/PostList.vue'
import { posts } from '@/content/posts'
import { site } from '@/content/site'
import { projects } from '@/content/projects'
import photography from '@/content/photography.json'
const nowProject = projects.find(project => project.id === site.now.project)
const featuredPhotos = [photography.photos[0], photography.photos[2]]
</script>
