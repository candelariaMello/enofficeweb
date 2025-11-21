<template>
  <div>
    <div 
      v-if="isOpen" 
      class="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
      @click="$emit('close')"
    ></div>
    
    <div 
      :class="['fixed top-0 left-0 h-full w-80 bg-white shadow-hard transform transition-transform duration-300 z-50', isOpen ? 'translate-x-0' : '-translate-x-full']"
    >
      <div class="p-6">
        <div class="flex justify-between items-center mb-8">
          <h2 class="text-2xl font-bold text-primary">ENSEI SOFTWARE</h2>
          <button @click="$emit('close')" class="text-neutral-dark hover:text-primary">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav class="space-y-4">
          <router-link 
            to="/" 
            class="flex items-center space-x-3 p-3 rounded-lg hover:bg-neutral transition-colors"
            @click="$emit('close')"
          >
            <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <span class="font-medium text-neutral-dark">Inicio</span>
          </router-link>

          <button 
            class="flex items-center space-x-3 p-3 rounded-lg hover:bg-neutral transition-colors w-full"
            @click="showInfo = !showInfo"
          >
            <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span class="font-medium text-neutral-dark">Información</span>
          </button>

          <div v-if="showInfo" class="ml-9 p-3 bg-neutral rounded-lg text-sm text-neutral-dark">
            <p class="mb-2">Sistema de pedidos para Casa Central</p>
            <p>Horarios: Lun-Vie 9:00-18:00</p>
          </div>

          <button 
            class="flex items-center space-x-3 p-3 rounded-lg hover:bg-neutral transition-colors w-full"
            @click="showUbicacion = !showUbicacion"
          >
            <svg class="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span class="font-medium text-neutral-dark">Ubicación</span>
          </button>

          <div v-if="showUbicacion" class="ml-9 p-3 bg-neutral rounded-lg text-sm text-neutral-dark">
            <p class="mb-2">Bv. Rondeau 123</p>
            <p>Córdoba Capital, Argentina</p>
          </div>

          <a 
            href="https://instagram.com" 
            target="_blank"
            class="flex items-center space-x-3 p-3 rounded-lg hover:bg-neutral transition-colors"
          >
            <svg class="w-6 h-6 text-primary-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            <span class="font-medium text-neutral-dark">Instagram</span>
          </a>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  isOpen: Boolean
})

defineEmits(['close'])

const showInfo = ref(false)
const showUbicacion = ref(false)
</script>
