/**
 * main.ts
 *
 * Bootstraps Vuetify and other plugins then mounts the App`
 */

// Plugins
import { registerPlugins } from '@/plugins'

// Components
import App from './App.vue'

// Composables
import { createApp } from 'vue'

// Styles
import 'unfonts.css'
import '@/styles/main.scss'

async function enableMocking() {
  if (import.meta.env.VITE_USE_MSW === 'true') {
    const { worker } = await import('@/mocks/browser')
    await worker.start({
      onUnhandledRequest: 'bypass',
    })
  }
}

async function bootstrap() {
  await enableMocking()

  const app = createApp(App)
  registerPlugins(app)
  app.mount('#app')
}

bootstrap()
