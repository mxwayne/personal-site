# src/assets/
> L2 | 父级: /src/CLAUDE.md

全站样式。原生 CSS，使用 @layer，不使用预处理器或 CSS-in-JS。
层顺序决定优先级：tokens → base → layout → components，后者覆盖前者，与选择器权重无关。
组件 .vue 文件不写 <style>。所有样式都写在这里。

成员清单
site.css: 唯一样式入口，由 main.ts 引入，声明层顺序并引入四个层文件
styles/tokens.css: 设计变量层，颜色、字体、字号、间距、圆角，浅色与深色两套值
styles/base.css: 元素默认样式与工具类 .skip-link、.sr-only，不写类级布局
styles/layout.css: 页面框架层，.page-shell、页头、页脚、各页网格，页头高度取 --header-height
styles/components.css: 部件层入口，只按原顺序 @import 下列八个片段，Vite 构建时内联
styles/components/controls.css: 链接、按钮、.tone-* 色调映射、状态标签，被其他部件复用
styles/components/home.css: 首页介绍区、精选项目拼贴（2 大 2 小）
styles/components/projects.css: 项目封面（16:10）、项目页分组与卡片
styles/components/lists.css: 文章列表、首页精选摄影、搜索框与 aria-pressed 筛选按钮
styles/components/reading.css: 文章页、目录、.prose 正文排版（Markdown 与关于页共用）
styles/components/about-contact.css: 关于页与联系页部件
styles/components/gallery.css: 媒体画廊网格与作品 dialog
styles/components/responsive.css: 900px、600px、360px 断点覆盖，必须最后导入

约定
新颜色、字号、间距先加到 tokens.css，再在其他层用 var() 引用。其他层不写字面颜色值；遮罩渐变中的 #000 只表示不透明度，不受此限。
深色模式只在 tokens.css 的 prefers-color-scheme: dark 中重定义变量。
--header-height 改动时，同步 base.css 的 scroll-padding-top 与 router 的锚点偏移 80px。
每个部件片段自带 @layer components 包裹。同名层按导入顺序合并，片段顺序即层内顺序。
断点规则只写进 responsive.css，不分散到各片段：同权重时，断点规则必须排在基础规则之后才能覆盖它们。
新部件放进对应片段。没有对应片段时新建文件，并在 components.css 中 responsive.css 之前导入。

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
