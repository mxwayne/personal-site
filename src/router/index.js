import { createRouter, createWebHistory, createMemoryHistory } from 'vue-router'
import { findPost, posts, articlePath } from '@/content/posts'
import { pageMetadata, updatePageMetadata } from '@/content/metadata'

export const routes = [
  { path: '/', name: 'home', component: () => import('@/views/Home.vue'), meta: { title: '首页' } },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/About.vue'),
    meta: { title: '关于我' },
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('@/views/Projects.vue'),
    meta: { title: '项目' },
  },
  {
    path: '/photography',
    name: 'photography',
    component: () => import('@/views/Photography.vue'),
    meta: { title: '摄影' },
  },
  {
    path: '/writing',
    name: 'writing',
    component: () => import('@/views/Writing.vue'),
    meta: { title: '文章' },
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/Contact.vue'),
    meta: { title: '联系' },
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
      if (to.path === from.path && to.hash === from.hash) return false
      if (to.hash) {
        // Initial navigation resolves before main.ts mounts the page.
        await new Promise(resolve => requestAnimationFrame(resolve))
        try {
          const el = document.getElementById(decodeURIComponent(to.hash.slice(1)))
          if (el) return { el, top: 24 }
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
