<template>
  <div class="container mx-auto px-4 py-8">
    <h2 class="text-3xl font-bold text-white mb-8">Categorías</h2>
    
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <router-link
        v-for="categoria in categorias"
        :key="categoria.id"
        :to="`/categoria/${categoria.id}`"
        class="group bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden shadow-soft hover:shadow-medium transition-all duration-300 hover:-translate-y-1"
      >
        <div class="aspect-video overflow-hidden">
          <img 
            :src="categoria.imagen" 
            :alt="categoria.nombre"
            class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
          >
        </div>
        <div class="p-6">
          <h3 class="text-xl font-bold text-white mb-2">{{ categoria.nombre }}</h3>
          <p class="text-accent-light text-sm">
            {{ categoria.subcategorias.length }} subcategorías
          </p>
        </div>
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { categorias } from '../utils/data'
</script>
