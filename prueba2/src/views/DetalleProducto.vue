<template>
  <div class="min-h-screen bg-gradient-to-br from-primary via-primary-600 to-primary-700 py-4">
    <!-- Notificación de producto agregado -->
    <Transition name="slide-down">
      <div 
        v-if="mostrarNotificacion"
        class="fixed top-20 right-4 z-50 bg-success text-white px-5 py-3 rounded-xl shadow-hard flex items-center gap-2"
      >
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
        </svg>
        <span class="font-bold text-sm">¡Producto agregado!</span>
      </div>
    </Transition>

    <div class="container mx-auto px-4 max-w-6xl">
      <button 
        @click="$router.back()" 
        class="flex items-center text-white hover:text-accent-light mb-3 transition-all hover:gap-3 gap-2"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span class="font-medium text-sm">Volver</span>
      </button>

      <div v-if="producto" class="bg-white rounded-2xl shadow-hard overflow-hidden" style="height: calc(100vh - 140px);">
        <div class="grid lg:grid-cols-2 gap-0 h-full">
          <!-- Carrusel de imágenes -->
          <div class="relative bg-gradient-to-br from-neutral-light to-neutral flex flex-col h-full">
            <div class="flex-1 relative overflow-hidden group">
              <img 
                :src="imagenActual" 
                :alt="producto.nombre"
                class="w-full h-full object-contain p-6 transition-transform duration-700 group-hover:scale-110"
              >
              
              <!-- Overlay sutil -->
              <div class="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
              
              <!-- Botones de navegación -->
              <div v-if="producto.imagenes && producto.imagenes.length > 1" class="absolute inset-0 flex items-center justify-between px-4 pointer-events-none">
                <button 
                  @click="anteriorImagen"
                  class="pointer-events-auto bg-white/90 hover:bg-white text-primary rounded-full p-2 transition-all shadow-medium hover:scale-110 hover:-translate-x-1 opacity-0 group-hover:opacity-100"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                
                <button 
                  @click="siguienteImagen"
                  class="pointer-events-auto bg-white/90 hover:bg-white text-primary rounded-full p-2 transition-all shadow-medium hover:scale-110 hover:translate-x-1 opacity-0 group-hover:opacity-100"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <!-- Badge de disponibilidad -->
              <div class="absolute top-4 right-4">
                <span 
                  :class="[
                    'px-3 py-1.5 rounded-full font-bold text-xs shadow-medium backdrop-blur-sm flex items-center gap-1.5',
                    producto.disponible ? 'bg-success/90 text-white' : 'bg-danger/90 text-white'
                  ]"
                >
                  <span class="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  {{ producto.disponible ? 'Disponible' : 'Sin stock' }}
                </span>
              </div>
            </div>

            <!-- Indicadores -->
            <div v-if="producto.imagenes && producto.imagenes.length > 1" class="flex justify-center gap-1.5 py-3 bg-white/50 backdrop-blur-sm">
              <button
                v-for="(img, index) in producto.imagenes"
                :key="index"
                @click="imagenIndex = index"
                :class="[
                  'rounded-full transition-all',
                  imagenIndex === index ? 'bg-accent w-6 h-2' : 'bg-gray-300 w-2 h-2 hover:bg-accent/50'
                ]"
              />
            </div>
          </div>

          <!-- Información del producto -->
          <div class="p-6 flex flex-col bg-gradient-to-br from-white to-neutral-light h-full overflow-y-auto">
            <!-- Header compacto -->
            <div class="mb-4">
              <span class="inline-block px-3 py-1 bg-gradient-to-r from-accent to-accent-dark text-white text-xs font-bold rounded-full mb-2 shadow-soft">
                {{ producto.subcategoria }}
              </span>
              
              <h1 class="text-2xl font-bold text-primary mb-2 leading-tight">
                {{ producto.nombre }}
              </h1>

              <p class="text-neutral-dark text-sm leading-relaxed">
                {{ producto.descripcion }}
              </p>
            </div>

            <!-- Selector de color compacto -->
            <div v-if="producto.colores && producto.colores.length > 0" class="mb-4">
              <label class="block text-primary font-bold mb-2 text-xs uppercase tracking-wide">
                Color:
              </label>
              <div class="flex flex-wrap gap-2">
                <button
                  v-for="color in producto.colores"
                  :key="color"
                  @click="colorSeleccionado = color"
                  :class="[
                    'px-4 py-2 rounded-lg font-semibold transition-all transform text-xs',
                    colorSeleccionado === color
                      ? 'bg-accent text-white shadow-medium scale-105 ring-2 ring-accent/30'
                      : 'bg-white text-primary border border-gray-200 hover:border-accent hover:scale-102 shadow-soft'
                  ]"
                >
                  {{ color }}
                </button>
              </div>
            </div>

            <!-- Características mini -->
            <div class="mb-4 p-3 bg-white rounded-xl shadow-soft border border-accent/10">
              <div class="grid grid-cols-2 gap-2">
                <div class="flex items-center gap-2">
                  <div class="w-7 h-7 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <span class="text-neutral-dark font-medium text-xs">Garantía</span>
                </div>
                
                <div class="flex items-center gap-2">
                  <div class="w-7 h-7 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
                    </svg>
                  </div>
                  <span class="text-neutral-dark font-medium text-xs">Envío</span>
                </div>
                
                <div class="flex items-center gap-2">
                  <div class="w-7 h-7 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <span class="text-neutral-dark font-medium text-xs">Fácil montaje</span>
                </div>
                
                <div class="flex items-center gap-2">
                  <div class="w-7 h-7 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  </div>
                  <span class="text-neutral-dark font-medium text-xs">Showroom</span>
                </div>
              </div>
            </div>

            <!-- Observaciones compactas -->
            <div class="mb-4">
              <label class="block text-primary font-bold mb-1.5 text-xs uppercase tracking-wide">
                Observaciones
              </label>
              <textarea
                v-model="observaciones"
                placeholder="Detalles especiales..."
                maxlength="150"
                class="w-full px-3 py-2 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 resize-none text-xs transition-all shadow-soft"
                rows="2"
              ></textarea>
              <p class="text-neutral-dark text-xs mt-1 text-right">{{ observaciones.length }}/150</p>
            </div>

            <!-- Footer compacto -->
            <div class="mt-auto pt-4 border-t-2 border-accent/10">
              <div class="flex items-center justify-between mb-3">
                <div>
                  <p class="text-neutral-dark text-xs font-medium mb-0.5">Total:</p>
                  <span class="text-3xl font-black bg-gradient-to-r from-accent to-accent-dark bg-clip-text text-transparent">
                    ${{ (producto.precio * cantidad).toLocaleString('es-AR') }}
                  </span>
                </div>
                
                <div class="flex items-center gap-2 bg-gradient-to-br from-neutral-light to-white rounded-xl p-1.5 shadow-soft border border-gray-200">
                  <button
                    @click="decrementarCantidad"
                    class="w-9 h-9 bg-danger hover:bg-danger/90 text-white rounded-lg transition-all hover:scale-110 active:scale-95 flex items-center justify-center font-bold shadow-soft"
                  >
                    −
                  </button>
                  <span class="w-10 text-center text-xl font-black text-primary">{{ cantidad }}</span>
                  <button
                    @click="incrementarCantidad"
                    class="w-9 h-9 bg-accent hover:bg-accent-dark text-white rounded-lg transition-all hover:scale-110 active:scale-95 flex items-center justify-center font-bold shadow-soft"
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                @click="agregarAlCarrito"
                :disabled="!producto.disponible"
                class="w-full bg-gradient-to-r from-accent to-accent-dark hover:from-accent-dark hover:to-accent text-white font-bold py-3 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-medium hover:shadow-hard hover:scale-102 active:scale-98 flex items-center justify-center gap-2 disabled:hover:scale-100"
              >
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span class="text-sm">{{ producto.disponible ? 'Agregar al carrito' : 'No disponible' }}</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="text-center py-12">
        <div class="bg-white/10 backdrop-blur-md rounded-2xl p-8 max-w-md mx-auto">
          <svg class="w-16 h-16 text-white/50 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-white text-lg font-bold">Producto no encontrado</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'
import { productos } from '../utils/data'

const route = useRoute()
const router = useRouter()
const cartStore = useCartStore()

const cantidad = ref(1)
const colorSeleccionado = ref('')
const observaciones = ref('')
const imagenIndex = ref(0)
const mostrarNotificacion = ref(false)

// Buscar el producto en todas las categorías
const producto = computed(() => {
  for (const categoria in productos) {
    const encontrado = productos[categoria].find(p => p.id === route.params.productoId)
    if (encontrado) return encontrado
  }
  return null
})

// Inicializar color por defecto
if (producto.value?.colores?.length > 0) {
  colorSeleccionado.value = producto.value.colores[0]
}

// Imagen actual del carrusel
const imagenActual = computed(() => {
  if (producto.value?.imagenes && producto.value.imagenes.length > 0) {
    return producto.value.imagenes[imagenIndex.value]
  }
  return producto.value?.imagen || ''
})

function incrementarCantidad() {
  cantidad.value++
}

function decrementarCantidad() {
  if (cantidad.value > 1) cantidad.value--
}

function anteriorImagen() {
  if (producto.value?.imagenes) {
    imagenIndex.value = (imagenIndex.value - 1 + producto.value.imagenes.length) % producto.value.imagenes.length
  }
}

function siguienteImagen() {
  if (producto.value?.imagenes) {
    imagenIndex.value = (imagenIndex.value + 1) % producto.value.imagenes.length
  }
}

function agregarAlCarrito() {
  if (!producto.value || !producto.value.disponible) return
  
  const productoConExtras = {
    ...producto.value,
    colorSeleccionado: colorSeleccionado.value,
    observaciones: observaciones.value
  }
  
  cartStore.addItem(productoConExtras, cantidad.value)
  
  // Mostrar notificación
  mostrarNotificacion.value = true
  setTimeout(() => {
    mostrarNotificacion.value = false
  }, 3000)
  
  // Abrir sidebar del carrito
  cartStore.openSidebar()
  
  // Resetear
  cantidad.value = 1
  observaciones.value = ''
}
</script>

<style scoped>
.slide-down-enter-active,
.slide-down-leave-active {
  transition: all 0.3s ease;
}

.slide-down-enter-from {
  transform: translateY(-100%);
  opacity: 0;
}

.slide-down-leave-to {
  transform: translateY(-100%);
  opacity: 0;
}
</style>