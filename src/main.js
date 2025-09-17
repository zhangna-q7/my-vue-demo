import { createApp } from 'vue'
import App from './App.vue'

// 仅在开发环境按需引入 vconsole，避免生产包体积膨胀
if (process.env.NODE_ENV !== 'production') {
  import('vconsole').then(({ default: VConsole }) => {
    const vConsole = new VConsole()
    vConsole.setOption('show', true)
  }).catch(() => {/* ignore */})
}

// 注册 Ionic PWA elements（树摇友好）
import { defineCustomElements } from '@ionic/pwa-elements/loader';
defineCustomElements(window);
createApp(App).mount('#app')
