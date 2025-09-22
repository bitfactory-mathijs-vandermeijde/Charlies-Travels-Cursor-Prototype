import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

// Import components
import Step1 from './components/Step1.vue'
import Step2 from './components/Step2.vue'
import Step3 from './components/Step3.vue'
import Step4 from './components/Step4.vue'
import Step5 from './components/Step5.vue'
import Step6 from './components/Step6.vue'
import Step7 from './components/Step7.vue'
import Step8 from './components/Step8.vue'
import Step9 from './components/Step9.vue'
import Step10 from './components/Step10.vue'

const routes = [
  { path: '/', redirect: '/step/1' },
  { path: '/step/1', component: Step1 },
  { path: '/step/2', component: Step2 },
  { path: '/step/3', component: Step3 },
  { path: '/step/4', component: Step4 },
  { path: '/step/5', component: Step5 },
  { path: '/step/6', component: Step6 },
  { path: '/step/7', component: Step7 },
  { path: '/step/8', component: Step8 },
  { path: '/step/9', component: Step9 },
  { path: '/step/10', component: Step10 }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

createApp(App).use(router).mount('#app')
