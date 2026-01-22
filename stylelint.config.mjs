/** @type {import("stylelint").Config} */
export default {
  files: ['**/*.{vue,css,scss,less}'],
  extends: [
    'stylelint-config-standard', // 基础 CSS 规则
    'stylelint-config-standard-scss', // SCSS 专用规则（替代原 /scss 路径）
    'stylelint-config-recommended-vue' // Vue 规则（主入口，无需加 /scss）
  ],
  // 指定解析器，让 stylelint 识别 Vue 文件中的 <style> 块
  customSyntax: 'postcss-html',
  ignores: [
    'node_modules/**/*',
    'dist/**/*',
    'build/**/*',
    'logs/**/*',
    '*.config.js' // 忽略配置文件（如 vite.config.js）中的样式（如有）
  ],
  rules: {
    // 保留之前的自定义规则，适配 Vue/SCSS
    'no-empty-source': null,
    'selector-class-pattern': null,
    // 兼容 SCSS 的 @use/@mixin 等语法（已由 stylelint-config-standard-scss 覆盖，可简化）
    'at-rule-no-unknown': null,
    // 兼容 Vue 的 :deep()/:slotted()
    'selector-pseudo-element-no-unknown': [true, { ignorePseudoElements: ['v-deep', 'deep'] }],
    'selector-pseudo-class-no-unknown': [true, { ignorePseudoClasses: ['slotted', 'deep'] }],
    // 可选：关闭和 Prettier 冲突的规则
    'value-keyword-case': null
  }
}
