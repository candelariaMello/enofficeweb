// Exportaciones principales de _comunes

// Componentes base
export * from './components/base'

// Layouts
export { default as DefaultLayout } from './layouts/DefaultLayout.vue'

// Views comunes
export { default as NotFound } from './views/pages/NotFound.vue'

// Components comunes
export { default as Modal } from './components/Modal.vue'

// Stores
export * from './stores/auth'

// Services
export * from './services/auth.service'
export * from './services/notification.service'
export * from './services/usuarios.service'

// Types
export * from './types/auth'
export * from './types/usuarios'
export * from './types/menu'

// Utils
export * from './utils/api-url'
export * from './utils/axios'
export * from './utils/dates'
export * from './utils/dialog'

// Plugins
export { default as registerComponents } from './plugins/components'
