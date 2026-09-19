import posts from 'virtual:blog-posts'

export { posts }
export const findPost = slug => posts.find(post => post.slug === slug)
export const articlePath = post => `/writing/${post.slug}`
export const formatDate = date => date.replaceAll('-', '.')
