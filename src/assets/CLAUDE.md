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
styles/components.css: 部件层，链接、按钮、卡片、正文 prose、画廊、对话框；914 行，超过 800 行上限

约定
新颜色、字号、间距先加到 tokens.css，再在其他层用 var() 引用。其他层不写字面颜色值；遮罩渐变中的 #000 只表示不透明度，不受此限。
深色模式只在 tokens.css 的 prefers-color-scheme: dark 中重定义变量。
--header-height 改动时，同步 base.css 的 scroll-padding-top 与 router 的锚点偏移 80px。

[PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
