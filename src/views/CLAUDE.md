# src/views/
> L2 | 父级: /src/CLAUDE.md

路由页面。每个文件对应 router/index.js 中的一条路由，按需分块加载。
页面只负责组合 components 与 content，不定义可复用部件。

成员清单
Home.vue: /，自我介绍、最近在做、精选项目、最近两篇文章、两张精选摄影
About.vue: /about，文案全部取自 site.ts
Projects.vue: /projects，按分组展示项目，筛选写入 ?group=，Blender 区只在全部与创作记录下显示
Photography.vue: /photography，把 photography.json 交给 MediaGallery
Writing.vue: /writing，全文搜索与分类筛选，写入 ?q= 与 ?category=，按年份分组
Article.vue: /writing/:slug，v-html 渲染构建期 Markdown，目录、相邻文章，slug 无效时复用 NotFound
Contact.vue: /contact，邮箱与社交链接取自 site.ts
NotFound.vue: 404 页，prerender 用它生成 dist/404.html，noindex 来自路由 meta

约定
每个页面只有一个 h1。scripts/verify-build.js 检查此约束。
筛选状态写入查询参数。静态 HTML 输出未筛选的完整内容，激活后在 onMounted 中读取参数。

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
