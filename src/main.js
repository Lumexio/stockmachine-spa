import './assets/main.css'
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import { useI18n } from './i18n.js'

document.documentElement.lang = useI18n().lang.value
createApp(App).use(router).mount('#app')
