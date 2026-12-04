/**
 * [INPUT]: 依赖 ./App.vue 根组件；依赖 ./router 的默认路由实例；依赖 ./assets/site.css 全局样式
 * [OUTPUT]: 无导出。副作用：把应用挂载到 #app
 * [POS]: src 的浏览器入口。#app 的 data-page 等于当前路径时，用 createSSRApp 激活预渲染 HTML；否则用 createApp 全新渲染。首屏路由分块加载失败时，以 initialLoadError 挂载 App，保留重试按钮。
 * [PROTOCOL]: 变更时更新此头部，然后检查 CLAUDE.md
 */

import { createApp, createSSRApp } from 'vue'
import App from './App.vue'
import router from './router'
import './assets/site.css'

const prerenderedPath = document.querySelector('#app')?.getAttribute('data-page')
const app = (prerenderedPath === window.location.pathname ? createSSRApp : createApp)(App)
app.use(router)
router
  .isReady()
  .then(() => app.mount('#app'))
  .catch(() => {
    // A missing initial route chunk must still leave a usable retry action.
    createApp(App, { initialLoadError: true }).use(router).mount('#app')
  })
