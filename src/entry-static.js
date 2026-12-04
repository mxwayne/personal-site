/**
 * [INPUT]: 依赖 vue/server-renderer 的 renderToString；依赖 ./router 的 createSiteRouter、routes；依赖 ./content/posts、./content/metadata
 * [OUTPUT]: 导出 render(path)、publicPaths、legacyPaths、siteOrigin
 * [POS]: src 的预渲染入口。只由 scripts/prerender.js 经 ssrLoadModule 加载，不进入浏览器包。publicPaths = 非重定向、无参数的路由 + 全部文章；legacyPaths = 重定向路由 + /articles/:slug。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import App from './App.vue'
import { createSiteRouter, routes } from './router'
import { posts, findPost, articlePath } from './content/posts'
import { pageMetadata, siteOrigin } from './content/metadata'

export { siteOrigin }
export const publicPaths = [
  ...routes.filter(route => !route.redirect && !route.path.includes(':')).map(route => route.path),
  ...posts.map(articlePath),
]
export const legacyPaths = [
  ...routes.filter(route => route.redirect && !route.path.includes(':')).map(route => route.path),
  ...posts.map(post => `/articles/${post.slug}`),
]
export async function render(path) {
  const router = createSiteRouter()
  const app = createSSRApp(App).use(router)
  await router.push(path)
  await router.isReady()
  const route = router.currentRoute.value
  const post = route.name === 'article' ? findPost(route.params.slug) : undefined
  const html = await renderToString(app)
  return { html, path: route.path, metadata: pageMetadata(route, post) }
}
