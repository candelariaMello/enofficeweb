<template>
  <div class="container mx-auto px-4 py-8">
    <button 
      @click="$router.back()" 
      class="flex items-center text-white hover:text-accent-light mb-6 transition-colors"
    >
      <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
      </svg>
      Volver a Subcategorías
    </button>

    <div class="mb-8">
      <h2 class="text-3xl font-bold text-white mb-2">{{ subcategoriaActual }}</h2>
      <p class="text-accent-light">{{ categoriaActual?.nombre }}</p>
    </div>

    <div v-if="productosSubcategoria.length === 0" class="text-center py-12">
      <svg class="w-16 h-16 text-neutral-light mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
      </svg>
      <p class="text-neutral-light text-lg">No hay productos disponibles en esta subcategoría</p>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div
        v-for="producto in productosSubcategoria"
        :key="producto.id"
        @click="verDetalle(producto)"
        class="bg-white/30 backdrop-blur-md rounded-2xl overflow-hidden shadow-soft cursor-pointer hover:shadow-medium transition-all hover:-translate-y-1"
      >
        <div class="aspect-video overflow-hidden">
          <img 
            :src="producto.imagen" 
            :alt="producto.nombre"
            class="w-full h-full object-cover"
          >
        </div>
        
        <div class="p-6">
          <div class="mb-2">
            <span class="inline-block px-3 py-1 bg-accent/20 text-accent-light text-xs rounded-full">
              {{ producto.subcategoria }}
            </span>
          </div>
          
          <h3 class="text-xl font-bold text-white mb-2">{{ producto.nombre }}</h3>
          <p class="text-neutral-light text-sm mb-4">{{ producto.descripcion }}</p>
          
          <div class="flex items-center justify-between">
            <span class="text-2xl font-bold text-accent-light">
              ${{ producto.precio.toLocaleString('es-AR') }}
            </span>
            <span 
              :class="['text-sm font-medium', producto.disponible ? 'text-success' : 'text-danger']"
            >
              {{ producto.disponible ? 'Disponible' : 'Sin stock' }}
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { categorias, productos } from '../utils/data'

const route = useRoute()
const router = useRouter()

const categoriaActual = computed(() => {
  return categorias.find(c => c.id === route.params.id)
})

const subcategoriaActual = computed(() => {
  return decodeURIComponent(route.params.subcategoria)
})

const productosSubcategoria = computed(() => {
  const productosCat = productos[route.params.id] || []
  return productosCat.filter(p => p.subcategoria === subcategoriaActual.value)
})

function verDetalle(producto) {
  router.push(`/producto/${producto.id}`)
}
</script> 