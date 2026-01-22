import { createMemoryHistory, createRouter } from 'vue-router'
import { resourceRoutes } from './resource'
import { courseRoutes } from './course'

const Home = () => import('@/pages/home/index.vue')

const routes = [{ path: '/', component: Home }, ...resourceRoutes, ...courseRoutes]

export const router = createRouter({
  history: createMemoryHistory(),
  routes
})
