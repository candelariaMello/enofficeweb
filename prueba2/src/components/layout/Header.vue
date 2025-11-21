<template>
  <header class="bg-white/10 backdrop-blur-md shadow-soft sticky top-0 z-30">
    <div class="container mx-auto px-4 py-4">
      <div class="flex justify-between items-center">
        <button @click="$emit('toggle-drawer')" class="text-white hover:text-accent-light">
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <h1 class="text-xl font-bold text-white">Sistema de Pedidos</h1>

        <button
          @click="$emit('toggle-cart')"
          class="relative text-white hover:text-accent-light transition-colors"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
          <span
            v-if="itemCount > 0"
            class="absolute -top-2 -right-2 bg-danger text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold"
          >
            {{ itemCount }}
          </span>
        </button>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useCartStore } from '../../stores/cart'

defineEmits(['toggle-drawer', 'toggle-cart'])

const cartStore = useCartStore()
const itemCount = computed(() => cartStore.itemCount)
</script>
