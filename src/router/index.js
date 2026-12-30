import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'

export const routes = [
  { path: '/', name: 'Home', component: HomePage },
  { path: '/pricing', name: 'Pricing', component: () => import('../pages/PricingPage.vue') },
  { path: '/download', name: 'Download', component: () => import('../pages/DownloadPage.vue') },
  { path: '/privacy', name: 'Privacy', component: () => import('../pages/LegalPage.vue'), props: { page: 'privacy' } },
  { path: '/terms', name: 'Terms', component: () => import('../pages/LegalPage.vue'), props: { page: 'terms' } },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

export default createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior: () => ({ top: 0 }),
})
