<template>
  <div :id="containerId"></div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { RESOURCE_PLATFORM_APP } from '@/constant/qiankun'
import { qiankunWindow } from 'vite-plugin-qiankun/dist/helper'
import { loadMicroSubApp } from '@/common/qiankun'

const containerId = 'resource-platform-app'

let microApp = null

onMounted(() => {
  console.log(`${containerId} 容器渲染了`)
  qiankunWindow.__IS_QIANKUN__ = true
  const container = document.querySelector(`#${containerId}`)
  microApp = loadMicroSubApp(container, RESOURCE_PLATFORM_APP)
})

onUnmounted(() => {
  microApp && microApp.unmount()
})
</script>

<style scoped lang="scss">
#resource-platform-app {
  width: 100vw;
  height: 100vh;
}
</style>
