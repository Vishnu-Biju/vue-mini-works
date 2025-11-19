import './assets/main.css'

import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import JobsList from './components/JobsList.vue'
import ApplyPage from './components/ApplyPage.vue'

const routes = [
  { path: '/', component: JobsList },
  { path: '/apply/:id', component: ApplyPage }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

const app = createApp(App)
app.use(router)
app.mount('#app')
