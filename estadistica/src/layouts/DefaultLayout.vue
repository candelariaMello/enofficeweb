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
        <!-- Menú dinámico basado en menuConfig -->
        <template v-for="item in menuConfig.items" :key="item.id">
          <template v-if="canShowMenuItem(item)">
            <!-- Elemento con hijos -->
            <div v-if="item.children && item.children.length > 0">
              <button
                @click="toggleSubmenu(item.id)"
                class="w-full flex items-center px-6 py-3 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-200"
              >
                <i :class="item.icon" class="w-5"></i>
                <span class="mx-4">{{ item.label }}</span>
                <i class="fas fa-chevron-down ml-auto transition-transform duration-200"
                   :class="{ 'transform rotate-180': openSubmenus[item.id] }"></i>
              </button>

              <!-- Submenú -->
              <div v-if="openSubmenus[item.id]" class="bg-gray-50">
                <router-link
                  v-for="child in item.children"
                  :key="child.id"
                  :to="child.route"
                  class="flex items-center px-12 py-3 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-200"
                  :class="{ 'active-submenu-item': route.path === child.route }"
                  v-if="canShowMenuItem(child)"
                >
                  <i :class="child.icon" class="w-5"></i>
                  <span class="mx-4">{{ child.label }}</span>
                </router-link>
              </div>
            </div>
            
            <!-- Elemento simple -->
            <router-link
              v-else
              :to="item.route"
              class="flex items-center px-6 py-3 text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors duration-200"
              :class="{ 'active-menu-item': route.path === item.route }"
            >
              <i :class="item.icon" class="w-5"></i>
              <span class="mx-4">{{ item.label }}</span>
            </router-link>
          </template>
        </template>
      </nav>

      <!-- User Profile and Logout -->
      <div v-if="menuConfig.showUserSection" class="border-t py-4 px-6">
        <div class="flex flex-col space-y-3">
          <div class="flex items-center gap-2">
            <i class="fas fa-user-circle text-gray-500"></i>
            <span class="text-gray-700 font-medium">{{ username }}</span>
            <button 
              @click="showPasswordModal = true"
              class="p-1.5 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors duration-200 focus:outline-none"
              title="Cambiar contraseña"
            >
              <i class="fas fa-key text-sm"></i>
            </button>
          </div>
          <BaseButton
            v-if="menuConfig.showLogout"
            variant="primary"            
            class="flex items-center justify-center gap-2 w-full"
            @click="logout"
          >
            <i class="fas fa-sign-out-alt"></i>
            <span>Salir</span>
          </BaseButton>
        </div>
      </div>
    </div>

    <!-- Botón de menú móvil - Ajustado z-index -->
    <div class="md:hidden fixed top-4 left-4 z-50">
      <button 
        @click="toggleSidebar" 
        class="p-2 rounded-md bg-white shadow-lg"
      >
        <i class="fas fa-bars"></i>
      </button>
    </div>

    <!-- Main Content - Ajustado para responsive -->
    <div class="transition-all duration-300" :class="{ 'md:ml-64': true, 'ml-0': !sidebarOpen }">
      <!-- Top Navigation Bar -->
      <nav class="bg-white shadow-lg">
        <div class="mx-auto px-2 sm:px-4">
          <div class="flex justify-end h-16">
            <div class="flex items-center">
              <span class="text-gray-700 font-medium">Estadística</span>
            </div>
          </div>
        </div>
      </nav>

      <!-- Page Content -->
      <main class="mx-auto px-2 sm:px-4 py-4">
        <router-view />
      </main>
    </div>
    
    <CambiarPasswordModal v-model="showPasswordModal" />
  </div>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useAuthStore } from '@common/stores/auth';
import { Rol } from '@/types/usuarios';
import CambiarPasswordModal from '@common/components/usuario/CambiarPasswordModal.vue';
import type { MenuConfig, MenuItem } from '@common/types/menu'

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

const username = computed(() => authStore.user?.username);
const openSubmenus = ref<Record<string, boolean>>({});
const showPasswordModal = ref(false);
const sidebarOpen = ref(false);

// Configuración del menú específica para Estadística
const menuConfig: MenuConfig = {
  items: [
    {
      id: 'inicio',
      label: 'Inicio',
      icon: 'fas fa-home',
      route: '/',
      requiresAuth: true
    },
    {
      id: 'cashflow',
      label: 'Flujo de fondos',
      icon: 'fas fa-credit-card',
      route: '/cashflow',
      requiresAuth: true
    },
    {
      id: 'productos',
      label: 'Productos',
      icon: 'fas fa-bar-chart',
      route: '/analisis-productos',
      requiresAuth: true
    },
    {
      id: 'medios-pago',
      label: 'Medios de pago',
      icon: 'fas fa-line-chart',
      route: '/analisis-mp',
      requiresAuth: true      
    },
    {
      id: 'compras',
      label: 'Compras',
      icon: 'fas fa-shopping-cart',
      route: '/analisis-compras',
      requiresAuth: true      
    }
  ],
  showUserSection: true,
  showLogout: true
};

// Verificar si el usuario puede ver un elemento del menú
const canShowMenuItem = (item: MenuItem): boolean => {
  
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
};

// Toggle submenu
const toggleSubmenu = (itemId: string) => {
  openSubmenus.value[itemId] = !openSubmenus.value[itemId];
};

// Mantener submenús abiertos cuando estamos en una de sus rutas
watch(() => route.path, (newPath) => {
  menuConfig.items.forEach(item => {
    if (item.children) {
      const isChildActive = item.children.some(child => child.route === newPath);
      if (isChildActive) {
        openSubmenus.value[item.id] = true;
      }
    }
  });
});

const logout = () => {
  authStore.logout();
  router.push('/login');
};

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value;
};

// Cerrar sidebar en móvil cuando cambia la ruta
watch(route, () => {
  if (window.innerWidth < 768) {
    sidebarOpen.value = false;
  }
});
</script>

<style>
.active-menu-item {
  background-color: var(--color-primary);
  color: white;
}

.active-menu-item i {
  color: white;
}

.active-submenu-item {
  background-color: var(--color-primary);
  color: white;
}

.active-submenu-item i {
  color: white;
}
</style>