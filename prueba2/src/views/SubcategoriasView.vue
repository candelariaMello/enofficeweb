<template>
  <div class="container mx-auto px-4 py-8">
    <button 
      @click="$router.push('/categorias')" 
      class="flex items-center text-white hover:text-accent-light mb-6 transition-colors"
    >
      <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
      </svg>
      Volver a Categorías
    </button>

    <h2 class="text-3xl font-bold text-white mb-8">{{ categoriaActual?.nombre }}</h2>

    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <router-link
        v-for="(subcategoria, index) in categoriaActual?.subcategorias"
        :key="index"
        :to="`/categoria/${$route.params.id}/subcategoria/${encodeURIComponent(subcategoria)}`"
        class="group bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1"
      >
        <div class="aspect-video overflow-hidden bg-gradient-to-br from-accent/20 to-accent/5 flex items-center justify-center">
          <svg class="w-16 h-16 text-accent-light group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </div>
        <div class="p-6">
          <h3 class="text-xl font-bold text-white mb-2">{{ subcategoria }}</h3>
          <p class="text-accent-light text-sm">
            {{ contarProductos(subcategoria) }} productos
          </p>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { categorias, productos } from '../utils/data'

const route = useRoute()

const categoriaActual = computed(() => {
  return categorias.find(c => c.id === route.params.id)
})

function contarProductos(subcategoria) {
  const productosCat = productos[route.params.id] || []
  return productosCat.filter(p => p.subcategoria === subcategoria).length
}
</script>