import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import { blogContentPlugin } from './scripts/blog-content.js'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue(), blogContentPlugin()],
  // 页脚的预渲染年份。prerender.js 重新加载本配置，取值与客户端构建一致
  define: {
    'import.meta.env.BUILD_YEAR': new Date().getFullYear(),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  // 端口固定：被占用时直接报错，不静默换端口，保证 README 与 .claude/launch.json 写的地址可信
  server: {
    port: 8080,
    host: '127.0.0.1',
    strictPort: true,
    open: false,
  },
  preview: {
    port: 4173,
    host: '127.0.0.1',
    strictPort: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['vue', 'vue-router'],
        },
      },
    },
  },
})
