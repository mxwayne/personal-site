<!--
  [INPUT]: 无脚本依赖
  [OUTPUT]: 路由页面 404
  [POS]: views 中的未找到页。prerender 用它生成 dist/404.html；Article.vue 在 slug 不存在时复用它。noindex 来自路由 meta。
  [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
-->
<template>
  <div class="page-shell not-found">
    <h1>这页暂时不在这里。</h1>
    <p>地址可能有误，或原来的页面已在整理中移除。<br />你可以从文章或作品继续浏览。</p>
    <div class="action-row">
      <RouterLink to="/writing" class="button">浏览文章</RouterLink
      ><RouterLink to="/projects" class="text-link">查看作品</RouterLink>
    </div>
  </div>
</template>
