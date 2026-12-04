/**
 * [INPUT]: 依赖 vite/client 类型
 * [OUTPUT]: 声明 virtual:blog-posts 模块及其 Post 类型；声明 import.meta.env.BUILD_YEAR
 * [POS]: src 的类型声明。Post 镜像 scripts/blog-content.js 中 parseArticle 的返回值。新增文章字段时，两处同时修改。BUILD_YEAR 由 vite.config.ts 的 define 注入。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

/// <reference types="vite/client" />
interface ImportMetaEnv {
  readonly BUILD_YEAR: number
}
declare module 'virtual:blog-posts' {
  interface Post {
    title: string
    slug: string
    date: string
    summary: string
    category: string
    tags: string[]
    legacyId?: number
    readingMinutes: number
    html: string
    headings: { id: string; text: string }[]
  }
  const posts: Post[]
  export default posts
}
