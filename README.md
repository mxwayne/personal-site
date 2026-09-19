# Wayne — Personal Site

Wayne 的轻量个人主页：介绍自己，展示项目与摄影作品，保存写作记录，并提供联系方式。

- 仓库：[mxwayne/personal-site](https://github.com/mxwayne/personal-site)
- 本地预览：`http://127.0.0.1:8080`。本轮尚未发布新版，没有已确认的新版公开网址。
- 技术栈：Vue 3、Vue Router、TypeScript 内容模型、Vite、CSS、Markdown。无需后端、数据库、账号或环境密钥。

## 运行与构建

Node 24 / npm 11（版本见 `.nvmrc`）。

```sh
nvm use
npm ci
npm run dev
npm run check-all  # lint、类型检查、测试、生产构建
npm run preview   # 预览 dist
```

构建命令为 `npm run build`，产物为 `dist/`。Vercel 配置使用 Vite 静态托管和 SPA 路由回退；无需服务端进程。

## 更新内容

- 个人简介、技能和联系方式：`src/content/site.ts`
- 项目：`src/content/projects.ts`；新增一项数据即可展示，截图和网站链接可选。
- 摄影：`src/content/photography.json`；添加唯一 ID、标题、分类和图片路径，分类自动生成。
- Blender 作品图片与视频：`src/content/visual-studies.json`；保留课程练习/独立创作的区分。
- 文章：在 `src/content/writing/` 新增 Markdown，填写以下元数据后写正文。

```yaml
---
title: '文章标题'
slug: 'my-first-post'
date: '2026-09-18'
summary: '一句话摘要'
category: '创作记录'
tags: ['设计']
draft: true
---
```

准备公开时设为 `draft: false`。日期必须加引号；重复 slug、无效日期和缺失字段会阻止构建。文章使用 `/writing/:slug`，历史文章地址保留跳转。Markdown 不接受原始 HTML。

网页图片放在 `public/images/portfolio/`，优先 WebP；视频放在 `public/media/`，按需播放。不要把原始大图、重复视频和构建产物提交进仓库。保留原片应使用独立的素材归档。

六个页面为 `/`、`/about`、`/projects`、`/photography`、`/writing`、`/contact`。结构与本轮验收证据见 [精简记录](docs/SIMPLIFICATION.md)。
