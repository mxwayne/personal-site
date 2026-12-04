/**
 * [INPUT]: 依赖 ./site.ts 的 site；读取 import.meta.env.VITE_SITE_URL
 * [OUTPUT]: 导出 normalizeSiteUrl、siteOrigin、pageMetadata、updatePageMetadata
 * [POS]: content 中的页面元数据生成器。pageMetadata 是纯函数，prerender 与浏览器共用，保证两端 head 一致。域名为空时输出 noindex，不生成 canonical 与分享图。导入写 ./site.ts 全名，让 Node 测试可直接加载本文件。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { site } from './site.ts'

export function normalizeSiteUrl(value = '') {
  if (!value.trim()) return ''
  const url = new URL(value)
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    url.pathname !== '/'
  ) {
    throw new Error('VITE_SITE_URL 必须是 HTTPS 根域名，不包含路径、凭据、查询或片段')
  }
  return url.origin
}

export const siteOrigin = normalizeSiteUrl(import.meta.env?.VITE_SITE_URL || '')

export function pageMetadata(route, post, origin = siteOrigin) {
  const title = `${post?.title || route.meta.title || '页面未找到'} · ${site.name}`
  const description = post?.summary || route.meta.description || site.description
  const noindex = !origin || route.meta.noindex || (route.name === 'article' && !post)
  const image = post?.cover || '/images/portfolio/early-morning.webp'
  const tags = [
    { name: 'description', content: description },
    { name: 'robots', content: noindex ? 'noindex,follow' : 'index,follow' },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:type', content: post ? 'article' : 'website' },
    { property: 'og:site_name', content: site.name },
    { property: 'og:locale', content: 'zh_CN' },
    { name: 'twitter:card', content: origin ? 'summary_large_image' : 'summary' },
    { name: 'twitter:title', content: title },
    { name: 'twitter:description', content: description },
  ]
  const canonical = origin && !noindex ? new URL(route.path, origin).href : ''
  if (canonical) tags.push({ property: 'og:url', content: canonical })
  if (origin) {
    tags.push({ property: 'og:image', content: new URL(image, origin).href })
    tags.push({ property: 'og:image:alt', content: post?.title || 'Wayne 的城市摄影' })
    tags.push({ name: 'twitter:image', content: new URL(image, origin).href })
  }
  if (post)
    tags.push({ property: 'article:published_time', content: `${post.date}T00:00:00+08:00` })
  return { title, tags, canonical }
}

export function updatePageMetadata(metadata) {
  document.title = metadata.title
  document.head
    .querySelectorAll('meta[data-page-meta], link[rel="canonical"]')
    .forEach(tag => tag.remove())
  for (const attributes of metadata.tags) {
    const key = attributes.name ? 'name' : 'property'
    document.head.querySelector(`meta[${key}="${attributes[key]}"]`)?.remove()
    const tag = document.createElement('meta')
    for (const [key, value] of Object.entries(attributes)) tag.setAttribute(key, value)
    tag.setAttribute('data-page-meta', '')
    document.head.append(tag)
  }
  if (metadata.canonical) {
    const tag = document.createElement('link')
    tag.rel = 'canonical'
    tag.href = metadata.canonical
    document.head.append(tag)
  }
}
