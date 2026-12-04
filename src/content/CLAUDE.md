# src/content/
> L2 | 父级: /src/CLAUDE.md

站点数据唯一来源。更新内容只改这个目录，不改组件。
本目录不依赖任何 Vue 组件。Node 测试与构建脚本直接导入这里的文件。

成员清单
site.ts: 个人信息，名称、简介、联系方式、技能、社交链接、now（首页"最近在做"）
projects.ts: 项目清单与三个分组，派生 stackTone、stageTone、projectInitial、projectStage
posts.js: 文章读取口，包装 virtual:blog-posts，定义文章 URL 规则 articlePath
metadata.js: 页面元数据生成器，校验 VITE_SITE_URL，pageMetadata 被预渲染与浏览器共用
photography.json: 摄影作品清单与首页主图 hero，交给 MediaGallery 渲染
visual-studies.json: Blender 作品清单，kind 区分课程练习与独立创作，可带 video
writing/*.md: 文章 Markdown，front matter 由 scripts/blog-content.js 校验

约定
site.now.project 必须等于 projects.ts 中某个项目 id。
project.status 是自由文本；projectStage 用正则推断阶段，阶段只决定标签颜色。
私有仓库不填 github 字段。原型与正式发布在 status 中区分。
文章必须写 draft: true 或 false。draft 为 true 的文章不进入任何输出。
文章与 JSON 引用的媒体放在 public/，只允许 webp 与 mp4，且每个文件都必须被引用。

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
