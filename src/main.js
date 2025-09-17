import { createApp } from 'vue'
import App from './App.vue'

// 仅在开发环境下按需引入 vconsole，避免生产包体积增大
if (process.env.NODE_ENV === 'development') {
  import('vconsole').then(({ default: VConsole }) => {
    const vConsole = new VConsole();
    vConsole.setOption('show', true)
  }).catch(() => {})
}

// Above the createApp() line
import { defineCustomElements } from '@ionic/pwa-elements/loader';
defineCustomElements(window);
createApp(App).mount('#app')
