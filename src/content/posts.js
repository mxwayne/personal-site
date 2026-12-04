/**
 * [INPUT]: 依赖 virtual:blog-posts（由 scripts/blog-content.js 的 Vite 插件生成）
 * [OUTPUT]: 导出 posts、findPost、articlePath、formatDate
 * [POS]: content 中文章数据的唯一读取口。posts 已排除草稿，按日期倒序。文章 URL 规则只在 articlePath 定义。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import posts from 'virtual:blog-posts'

export { posts }
export const findPost = slug => posts.find(post => post.slug === slug)
export const articlePath = post => `/writing/${post.slug}`
export const formatDate = date => date.replaceAll('-', '.')
