/// <reference types="vite/client" />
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
