import { createWebHistory, createRouter } from 'vue-router'
import { resourceRoutes } from './resource'
import { courseRoutes } from './course'

const Home = () => import('@/pages/home/index.vue')

const routes = [{ path: '/home', component: Home }, ...resourceRoutes, ...courseRoutes]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
