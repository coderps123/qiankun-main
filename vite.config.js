import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path'
import basicSsl from '@vitejs/plugin-basic-ssl' // 导入插件

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), basicSsl()], // 启用 SSL 插件
  resolve: {
    alias: {
      '@': path.resolve(__dirname, 'src')
    }
  },
  server: {
    https: true, // https支持
    open: false, // 运行自动打开浏览器
    hmr: true, // 自动热更新
    cors: true, // 默认启用并允许任何源
    host: 'qiankun-main.com',
    port: 60000,
    headers: {
      'Access-Control-Allow-Origin': '*'
    }
  }
})
