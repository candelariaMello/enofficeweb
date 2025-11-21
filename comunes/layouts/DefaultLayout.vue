<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Overlay para el fondo cuando el menú está abierto en móvil -->
    <div 
      v-if="sidebarOpen" 
      class="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
      @click="toggleSidebar"
    ></div>

    <!-- Sidebar - Ajustado z-index -->
    <div 
      class="fixed inset-y-0 left-0 w-64 bg-white shadow-lg flex flex-col transform transition-transform duration-300 md:translate-x-0 -translate-x-full z-40" 
      :class="{ '-translate-x-full': !sidebarOpen, 'translate-x-0': sidebarOpen }"
    >
      <!-- Logo -->
      <div class="flex items-center justify-center h-16 border-b">
        <img src="@common/assets/images/logo/logo_mini.png" alt="Logo" class="h-10 w-auto" />
      </div>
      
      <!-- Navigation Links -->
      <nav class="mt-6 flex-grow">
        <!-- Menú dinámico -->
        <template v-for="item in menuConfig.items" :key="item.id">
          <!-- Elementos simples del menú -->
          <router-link
            v-if="!item.children && canShowMenuItem(item)"
            :to="item.route"
            class="flex items-center px-6 py-3 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-200"
            :class="{ 'active-menu-item': route.path === item.route }"
          >
            <i :class="item.icon + ' w-5'"></i>
            <span class="mx-4">{{ item.label }}</span>
          </router-link>

          <!-- Elementos con submenú -->
          <div v-else-if="item.children && canShowMenuItem(item)" class="relative">
            <button
              @click="toggleSubmenu(item.id)"
              class="flex items-center justify-between w-full px-6 py-3 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-200"
            >
              <div class="flex items-center">
                <i :class="item.icon + ' w-5'"></i>
                <span class="mx-4">{{ item.label }}</span>
              </div>
              <i 
                class="fas fa-chevron-down transition-transform duration-200"
                :class="{ 'rotate-180': openSubmenus[item.id] }"
              ></i>
            </button>
            
            <!-- Submenú -->
            <div v-if="openSubmenus[item.id]" class="bg-gray-50">
              <template v-for="subitem in item.children" :key="subitem.id">
                <router-link
                  v-if="canShowMenuItem(subitem)"
                  :to="subitem.route"
                  class="flex items-center px-12 py-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-200"
                  :class="{ 'active-submenu-item': route.path === subitem.route }"
                >
                  <i :class="subitem.icon + ' w-4'"></i>
                  <span class="mx-4">{{ subitem.label }}</span>
                </router-link>
              </template>
            </div>
          </div>
        </template>
      </nav>

      <!-- User Section -->
      <div v-if="menuConfig.showUserSection" class="border-t p-4">
        <div class="flex items-center space-x-3">
          <div class="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
            <i class="fas fa-user text-gray-600"></i>
          </div>
          <div class="flex-1">
            <p class="text-sm font-medium text-gray-700">{{ user?.name || 'Usuario' }}</p>
            <p class="text-xs text-gray-500">{{ user?.role || 'admin' }}</p>
          </div>
          <button
            @click="showPasswordModal = true"
            class="text-gray-400 hover:text-gray-600 transition-colors"
            title="Cambiar contraseña"
          >
            <i class="fas fa-key"></i>
          </button>
        </div>
        
        <div v-if="menuConfig.showLogout" class="mt-3">
          <button
            @click="logout"
            class="flex items-center w-full px-3 py-2 text-sm text-gray-500 hover:bg-gray-100 hover:text-gray-900 rounded-md transition-colors duration-200"
          >
            <i class="fas fa-sign-out-alt w-4"></i>
            <span class="mx-2">Salir</span>
          </button>
        </div>
      </div>
    </div>

    <!-- Main Content -->
    <div class="md:ml-64">
      <!-- Top Bar -->
      <div class="bg-white shadow-sm border-b border-gray-200">
        <div class="flex items-center justify-between h-16 px-6">
          <button
            @click="toggleSidebar"
            class="md:hidden p-2 rounded-md text-gray-500 hover:text-gray-600 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
          >
            <i class="fas fa-bars"></i>
          </button>
          
          <div class="flex items-center space-x-4">
            <h1 class="text-xl font-semibold text-gray-900">{{ pageTitle }}</h1>
          </div>
        </div>
      </div>

      <!-- Page Content -->
      <main class="p-6">        
        <slot />
      </main>
    </div>

    <!-- Modal para cambiar contraseña -->
    <div v-if="showPasswordModal" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg shadow-xl p-6 w-full max-w-md">
        <h3 class="text-lg font-medium text-gray-900 mb-4">Cambiar Contraseña</h3>
        <form @submit.prevent="changePassword">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Contraseña Actual</label>
              <input
                v-model="passwordForm.current"
                type="password"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Nueva Contraseña</label>
              <input
                v-model="passwordForm.new"
                type="password"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Confirmar Contraseña</label>
              <input
                v-model="passwordForm.confirm"
                type="password"
                class="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>
          <div class="flex justify-end space-x-3 mt-6">
            <button
              type="button"
              @click="showPasswordModal = false"
              class="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 border border-gray-300 rounded-md hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              Cancelar
            </button>
            <button
              type="submit"
              class="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Cambiar
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import type { MenuConfig } from '@common/types/menu'

interface Props {
  menuConfig: MenuConfig
}

const props = defineProps<Props>()

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

// Estados reactivos
const sidebarOpen = ref(false)
const openSubmenus = ref<Record<string, boolean>>({})
const showPasswordModal = ref(false)

// Formulario de cambio de contraseña
const passwordForm = ref({
  current: '',
  new: '',
  confirm: ''
})

// Datos del usuario
const user = computed(() => authStore.user)

// Título de la página
const pageTitle = computed(() => {
  // Buscar el título basado en la ruta actual
  const findMenuItem = (items: any[]) => {
    for (const item of items) {
      if (item.route === route.path) {
        return item
      }
      if (item.children) {
        const found = findMenuItem(item.children)
        if (found) return found
      }
    }
    return null
  }
  
  const currentItem = findMenuItem(props.menuConfig.items || [])
  return currentItem?.label || 'Dashboard'
})

// Funciones
const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const toggleSubmenu = (itemId: string) => {
  openSubmenus.value[itemId] = !openSubmenus.value[itemId]
}

const canShowMenuItem = (item: any) => {
  // Verificar que el item existe y tiene la estructura correcta
  if (!item || typeof item !== 'object') {
    console.warn('Invalid menu item:', item)
    return false
  }

  // Si no requiere autenticación, mostrar siempre
  if (!item.requiresAuth) {
    return true
  }

  // Si requiere autenticación, verificar que el usuario esté logueado
  // if (!authStore.isAuthenticated) {
  //   return false
  // }

  // Si no tiene roles específicos, mostrar si está autenticado
  if (!item.roles || !Array.isArray(item.roles) || item.roles.length === 0) {
    return true
  }

  // Verificar roles específicos (roles son números enteros)
  const userRole = authStore.user?.role // Debe ser un número
  return item.roles.includes(userRole)
}

const logout = async () => {
  try {
    await authStore.logout()
    router.push('/login')
  } catch (error) {
    console.error('Error al cerrar sesión:', error)
  }
}

const changePassword = async () => {
  if (passwordForm.value.new !== passwordForm.value.confirm) {
    alert('Las contraseñas no coinciden')
    return
  }

  try {
    // Implementar lógica de cambio de contraseña
    console.log('Cambiar contraseña:', passwordForm.value)
    showPasswordModal.value = false
    passwordForm.value = { current: '', new: '', confirm: '' }
  } catch (error) {
    console.error('Error al cambiar contraseña:', error)
  }
}
</script>
