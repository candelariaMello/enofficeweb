<template>
  <div class="container mx-auto px-4 py-8">
    <button 
      @click="$router.back()" 
      class="flex items-center text-white hover:text-accent-light mb-6 transition-colors"
    >
      <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
      </svg>
      Volver
    </button>

    <h2 class="text-3xl font-bold text-white mb-8">Carrito de Compras</h2>

    <div v-if="cartStore.items.length === 0" class="bg-white/10 backdrop-blur-md rounded-2xl p-12 text-center">
      <svg class="w-24 h-24 mx-auto text-neutral-dark mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
      <p class="text-white text-xl mb-4">Tu carrito está vacío</p>
      <router-link to="/" class="inline-block bg-accent hover:bg-accent-dark text-white font-medium px-6 py-3 rounded-lg transition-colors">
        Ir a categorías
      </router-link>
    </div>

    <div v-else class="grid lg:grid-cols-3 gap-6">
      <div class="lg:col-span-2 space-y-4">
        <div
          v-for="(item, index) in cartStore.items"
          :key="`${item.id}-${item.colorSeleccionado}`"
          class="bg-white/10 backdrop-blur-md rounded-2xl p-6 flex gap-4"
        >
          <img 
            :src="item.imagen" 
            :alt="item.nombre"
            class="w-24 h-24 object-cover rounded-lg"
          >
          
          <div class="flex-1">
            <h3 class="text-lg font-bold text-white mb-1">{{ item.nombre }}</h3>
            <p class="text-accent-light text-sm mb-2">{{ item.categoria }}</p>
            <p v-if="item.colorSeleccionado" class="text-neutral-light text-sm">
              Color: {{ item.colorSeleccionado }}
            </p>
          </div>

          <div class="flex flex-col items-end justify-between">
            <button 
              @click="cartStore.removeItem(index)"
              class="text-danger hover:text-red-400 transition-colors"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>

            <div class="flex items-center gap-3">
              <button 
                @click="cartStore.updateQuantity(index, item.cantidad - 1)"
                class="w-8 h-8 bg-accent/20 hover:bg-accent/30 text-white rounded-lg transition-colors"
              >
                -
              </button>
              <span class="text-white font-medium w-8 text-center">{{ item.cantidad }}</span>
              <button 
                @click="cartStore.updateQuantity(index, item.cantidad + 1)"
                class="w-8 h-8 bg-accent/20 hover:bg-accent/30 text-white rounded-lg transition-colors"
              >
                +
              </button>
            </div>

            <p class="text-accent-light font-bold">
              ${{ (item.precio * item.cantidad).toLocaleString('es-AR') }}
            </p>
          </div>
        </div>
      </div>

      <div class="lg:col-span-1">
        <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 sticky top-24">
          <h3 class="text-xl font-bold text-white mb-6">Resumen</h3>
          
          <div class="space-y-3 mb-6">
            <div class="flex justify-between text-neutral-light">
              <span>Productos ({{ cartStore.itemCount }})</span>
              <span>${{ cartStore.total.toLocaleString('es-AR') }}</span>
            </div>
            <div class="border-t border-accent/30 pt-3 flex justify-between text-white font-bold text-lg">
              <span>Total</span>
              <span>${{ cartStore.total.toLocaleString('es-AR') }}</span>
            </div>
          </div>

         <router-link 
  to="/checkout"
  class="block w-full bg-success hover:bg-success/90 text-white text-center font-bold py-3 rounded-xl transition-all hover:shadow-medium hover:scale-102"
>
  Continuar con la compra
</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
</script>
