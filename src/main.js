import { createApp } from 'vue'
import App from './App.vue'

// 仅在开发环境按需加载 vconsole，避免生产包体积膨胀
if (process.env.NODE_ENV !== 'production') {
  import(/* webpackChunkName: "vconsole" */ 'vconsole').then(({ default: VConsole }) => {
    const vConsole = new VConsole();
    vConsole.setOption('show', true);
  });
}

// Above the createApp() line
import { defineCustomElements } from '@ionic/pwa-elements/loader';
defineCustomElements(window);
createApp(App).mount('#app')
