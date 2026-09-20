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
