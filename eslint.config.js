import js from '@eslint/js'
import globals from 'globals'
import pluginVue from 'eslint-plugin-vue'
import { defineConfig } from 'eslint/config'
// 导入 prettier 配置集（无需注册为插件）
import prettierConfig from 'eslint-config-prettier'
// 导入 Vue 解析器
import vueParser from 'vue-eslint-parser'

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs,vue}'],
    plugins: {
      js,
      vue: pluginVue // 必须注册 Vue 插件，否则 Vue 规则不生效
    },
    extends: [
      'js/recommended',
      prettierConfig // 导入 prettier 配置集（禁用冲突规则）
    ],
    languageOptions: {
      globals: {
        // SPA 页面核心：浏览器环境全局变量（window/document 等）
        ...globals.browser,
        // 补充：Node 环境变量（仅按需添加，比如配置文件用到 __dirname 时）
        ...globals.node
      },
      parser: vueParser,
      parserOptions: {
        ecmaVersion: 'latest', // 可选：指定 ES 版本，提升兼容性
        // 修复4：明确指定 parser 为 JS 解析器，禁用 TS 解析逻辑
        // parser: js.parser,
        // 关键：禁用 TS 相关的解析选项
        project: null, // 关闭 TS 项目校验
        tsconfigRootDir: null
      }
    },
    ignores: ['node_modules/**/*', 'dist/**/*', 'build/**/*', 'logs/**/*'],
    rules: {
      // 配置 vue/multi-word-component-names 规则：允许指定单单词组件名
      'vue/multi-word-component-names': 'off'
    }
  }
])
