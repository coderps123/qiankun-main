import { loadMicroApp } from 'qiankun'

/**
 * 加载微前端子应用
 * @param {*} container 真实 dom 节点
 * @param {*} appConfig 应用的基础配置
 * @param {*} configuration 额外的配置
 * @returns microApp 实例
 */
export const loadMicroSubApp = (container, appConfig, configuration) => {
  const { name, entry, routerBase } = appConfig
  //封装一层，方便直接注入constants中的配置
  return loadMicroApp(
    {
      name, // 应用名
      entry, // 子应用的入口
      container, // 挂载点
      props: {
        // 通过props将routerBase传入子应用
        routerBase // 子应用的路由base
      }
    },
    {
      ...configuration // 额外的配置
    }
  )
}
