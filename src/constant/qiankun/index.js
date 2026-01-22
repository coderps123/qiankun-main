// 资源管理子应用配置
export const RESOURCE_PLATFORM_APP = {
  // 子应用名，需要和子应用的vite.config.js中配置的qiankun子应用名字一致,
  name: 'resource-platform-app',
  // 入口页面，开发环境需要设置该配置项的host -> 生产环境用根路径
  entry: process.env.NODE_ENV == 'development' ? '//resource-platform.polymas.com:8990' : '/resource-hub/',
  // 子应用路由base,加载子应用时传入，子应用从props中读取后设置
  routerBase: '/resource-hub'
}
