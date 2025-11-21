<template>
  <Teleport to="body">
    <!-- Overlay oscuro -->
    <Transition name="fade">
      <div 
        v-if="cartStore.sidebarOpen"
        @click="cartStore.closeSidebar()"
        class="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
      />
    </Transition>

    <!-- Sidebar del carrito -->
    <Transition name="slide">
      <div 
        v-if="cartStore.sidebarOpen"
        class="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-primary shadow-hard z-50 flex flex-col"
      >
        <!-- Header del carrito -->
        <div class="flex items-center justify-between p-6 border-b border-accent/30">
          <h2 class="text-2xl font-bold text-white">Mi Carrito</h2>
          <button 
            @click="cartStore.closeSidebar()"
            class="text-white hover:text-accent-light transition-colors p-2 hover:bg-white/10 rounded-lg"
          >
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <!-- Lista de productos -->
        <div class="flex-1 overflow-y-auto p-6 space-y-4">
          <!-- Carrito vacío -->
          <div v-if="cartStore.items.length === 0" class="text-center py-12">
            <svg class="w-16 h-16 mx-auto text-neutral-dark mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <p class="text-neutral-light text-lg">Tu carrito está vacío</p>
          </div>

          <!-- Items del carrito -->
          <div
            v-for="(item, index) in cartStore.items"
            :key="`${item.id}-${item.colorSeleccionado}-${index}`"
            class="bg-white/10 backdrop-blur-md rounded-xl p-4 flex gap-4"
          >
            <!-- Imagen del producto -->
            <img 
              :src="item.imagen" 
              :alt="item.nombre"
              class="w-20 h-20 object-cover rounded-lg flex-shrink-0"
            >
            
            <!-- Información del producto -->
            <div class="flex-1 min-w-0">
              <h3 class="text-white font-bold mb-1 truncate">{{ item.nombre }}</h3>
              <p v-if="item.colorSeleccionado" class="text-neutral-light text-sm mb-2">
                Color: {{ item.colorSeleccionado }}
              </p>
              
              <!-- Controles de cantidad y eliminar -->
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2">
                  <button 
                    @click="cartStore.updateQuantity(index, item.cantidad - 1)"
                    class="w-7 h-7 bg-accent/20 hover:bg-accent/30 text-white rounded-lg transition-colors flex items-center justify-center"
                  >
                    <span class="text-lg leading-none">−</span>
                  </button>
                  <span class="text-white font-medium w-8 text-center">{{ item.cantidad }}</span>
                  <button 
                    @click="cartStore.updateQuantity(index, item.cantidad + 1)"
                    class="w-7 h-7 bg-accent/20 hover:bg-accent/30 text-white rounded-lg transition-colors flex items-center justify-center"
                  >
                    <span class="text-lg leading-none">+</span>
                  </button>
                </div>

                <button 
                  @click="cartStore.removeItem(index)"
                  class="text-danger hover:text-red-400 transition-colors p-1"
                  title="Eliminar"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>

              <!-- Precio del item -->
              <p class="text-accent-light font-bold mt-2">
                ${{ (item.precio * item.cantidad).toLocaleString('es-AR') }}
              </p>
            </div>
          </div>
        </div>

        <!-- Footer con totales y acciones -->
        <div v-if="cartStore.items.length > 0" class="border-t border-accent/30 p-6 space-y-4 bg-primary-600">
          <div class="flex justify-between text-neutral-light">
            <span>Productos ({{ cartStore.itemCount }})</span>
            <span>${{ cartStore.total.toLocaleString('es-AR') }}</span>
          </div>
          
          <div class="flex justify-between text-white font-bold text-xl">
            <span>Total</span>
            <span>${{ cartStore.total.toLocaleString('es-AR') }}</span>
          </div>

          <div class="space-y-2">
            <router-link 
              to="/checkout"
              @click="cartStore.closeSidebar()"
              class="block w-full bg-accent hover:bg-accent-dark text-white text-center font-medium py-3 rounded-lg transition-colors"
            >
              Finalizar Compra
            </router-link>
            
            <router-link 
              to="/carrito"
              @click="cartStore.closeSidebar()"
              class="block w-full bg-white/10 hover:bg-white/20 text-white text-center font-medium py-3 rounded-lg transition-colors"
            >
              Ver Carrito Completo
            </router-link>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
import { useCartStore } from '../../stores/cart'

const cartStore = useCartStore()
</script>

<style scoped>
/* Animación del overlay */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

/* Animación del sidebar */
.slide-enter-active,
.slide-leave-active {
  transition: transform 0.3s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateX(100%);
}
</style>