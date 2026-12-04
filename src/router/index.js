/**
 * [INPUT]: 依赖 vue-router；依赖 @/content/posts 的 findPost、posts、articlePath；依赖 @/content/metadata 的 pageMetadata、updatePageMetadata
 * [OUTPUT]: 导出 routes、createSiteRouter()；默认导出浏览器端路由实例
 * [POS]: src 的唯一路由表。页面标题与描述写在路由 meta。重定向路由承接旧站地址，prerender 为每条生成兼容 HTML。SSR 用内存 history；浏览器在每次导航后刷新 head 元数据。锚点滚动偏移 80px，对应 64px 吸顶页头。新增页面或旧地址时，同步修改 scripts/verify-build.js 的路径清单。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router'
import { findPost, posts, articlePath } from '@/content/posts'
import { pageMetadata, updatePageMetadata } from '@/content/metadata'

export const routes = [
  { path: '/', name: 'home', component: () => import('@/views/Home.vue'), meta: { title: '首页' } },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/About.vue'),
    meta: {
      title: '关于我',
      description:
        '认识 Wayne：全职 Vibe Builder，从视觉设计出发，与 AI 一起构建实用产品，也用摄影记录日常。',
    },
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('@/views/Projects.vue'),
    meta: {
      title: '项目',
      description:
        'Wayne 的产品、工具与创作记录：OpenFlow、Agent Pulse、Tango、POPO，以及设计与 Blender 练习。',
    },
  },
  {
    path: '/photography',
    name: 'photography',
    component: () => import('@/views/Photography.vue'),
    meta: {
      title: '摄影',
      description: 'Wayne 的摄影作品：自然、城市，以及日常里值得停留的瞬间。',
    },
  },
  {
    path: '/writing',
    name: 'writing',
    component: () => import('@/views/Writing.vue'),
    meta: {
      title: '文章',
      description:
        'Wayne 的文章归档：记录从想法到实现的项目取舍、开发过程，以及摄影与创作中的思考。',
    },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/Contact.vue'),
    meta: {
      title: '联系',
      description:
        '通过邮件或社交平台联系 Wayne，聊聊产品构建、AI 工具，或分享一个值得动手实现的想法。',
    },
  },
  {
    path: '/writing/:slug',
    name: 'article',
    component: () => import('@/views/Article.vue'),
    beforeEnter: to =>
      findPost(to.params.slug)
        ? true
        : { name: 'not-found', params: { pathMatch: to.path.slice(1).split('/') }, replace: true },
  },
  { path: '/blog', redirect: '/writing' },
  { path: '/articles/:slug', redirect: to => `/writing/${to.params.slug}` },
  ...posts
    .filter(post => post.legacyId)
    .map(post => ({ path: `/blog/${post.legacyId}`, redirect: articlePath(post) })),
  {
    path: '/works',
    redirect: to => (to.query.type === 'models' ? '/projects#blender-studies' : '/photography'),
  },
  { path: '/photoindex', redirect: '/photography' },
  { path: '/3d-modelling', redirect: '/projects#blender-studies' },
  { path: '/videoindex', redirect: '/projects#blender-studies' },
  { path: '/subscribe', redirect: '/contact' },
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFound.vue'),
    meta: { title: '页面未找到', noindex: true },
  },
]

export function createSiteRouter() {
  const router = createRouter({
    history: import.meta.env.SSR
      ? createMemoryHistory()
      : createWebHistory(import.meta.env.BASE_URL),
    routes,
    async scrollBehavior(to, from, savedPosition) {
      if (savedPosition) return savedPosition
      // Query-only updates (filters) and dropping a hash keep the reader in place.
      if (to.path === from.path && (to.hash === from.hash || !to.hash)) return false
      if (to.hash) {
        // Initial navigation resolves before main.ts mounts the page.
        await new Promise(resolve => requestAnimationFrame(resolve))
        try {
          const el = document.getElementById(decodeURIComponent(to.hash.slice(1)))
          // Clear the 64px sticky header (--header-height) plus breathing room.
          if (el) return { el, top: 80 }
        } catch {
          /* A malformed URL fragment should not break navigation. */
        }
      }
      return { top: 0 }
    },
  })
  if (!import.meta.env.SSR) {
    router.afterEach(to => {
      const post = to.name === 'article' ? findPost(to.params.slug) : undefined
      updatePageMetadata(pageMetadata(to, post))
    })
  }
  return router
}

export default createSiteRouter()
