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
