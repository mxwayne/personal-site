# src/components/
> L2 | 父级: /src/CLAUDE.md

可复用组件。只接收属性并渲染，不调用 router，不写查询参数。
数据来自调用方或 content/，组件不保存跨页状态。

成员清单
FeaturedProjects.vue: 首页精选拼贴，最多 4 项，大/小/小/大 排列，有封面的项目优先进入大格
ProjectCard.vue: 项目页卡片，article id 等于项目 id，是 /projects#id 的锚点目标
ProjectCover.vue: 项目封面，有 cover 输出带宽高的 img，无 cover 输出 stackTone 着色的装饰封面
StatusTag.vue: 项目状态标签，显示 status 原文，颜色由 stageTone 推断
MediaGallery.vue: 摄影页与 Blender 区共用画廊，按 filterKey 筛选，原生 dialog 查看，关闭后焦点回到触发按钮
blog/PostList.vue: 文章列表，headingLevel 由调用方传入，用于保持标题层级
layout/Header.vue: 全站页头与主导航，位于文章详情页时"文章"项保持激活
layout/Footer.vue: 全站页脚，联系、GitHub、文章归档链接，年份先用构建年份 BUILD_YEAR，激活后换成访问年份

约定
外链使用 target="_blank" rel="noopener noreferrer"。正文中的外链再附 .sr-only 的"新窗口打开"提示。
图片写明 width 与 height，防止布局跳动。非首屏图片使用 loading="lazy"。
模板中不直接调用随时间或环境变化的值（如 new Date()）。用构建期常量做初值，在 onMounted 中更新，否则预渲染 HTML 与激活结果不一致。

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
