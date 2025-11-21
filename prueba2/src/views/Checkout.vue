<template>
  <div class="min-h-screen bg-gradient-to-br from-primary via-primary-600 to-primary-700 py-6">
    <div class="container mx-auto px-4 max-w-6xl">
      <button
        @click="$router.back()"
        class="flex items-center text-white hover:text-accent-light mb-4 transition-all hover:gap-3 gap-2"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        <span class="text-sm font-medium">Volver al carrito</span>
      </button>

      <h2 class="text-2xl font-bold text-white mb-5">Completar Pedido</h2>

      <div class="grid lg:grid-cols-3 gap-5">
        <div class="lg:col-span-2">
          <form @submit.prevent="finalizarPedido" class="bg-white rounded-xl shadow-hard p-6 space-y-4">
            
            <!-- Sección: Datos del Documento -->
            <div class="pb-4 border-b border-gray-200">
              <h3 class="text-base font-bold text-primary mb-3 flex items-center gap-2">
                <svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                </svg>
                Documento
              </h3>

              <div class="grid md:grid-cols-3 gap-3">
                <div>
                  <label class="block text-primary font-semibold text-xs mb-1.5">Tipo Doc.</label>
                  <select
                    v-model="formData.tipoDoc"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                    required
                  >
                    <option value="DNI">DNI</option>
                    <option value="CUIL">CUIL</option>
                    <option value="CUIT">CUIT</option>
                  </select>
                </div>
                <div class="md:col-span-2">
                  <label class="block text-primary font-semibold text-xs mb-1.5">Número</label>
                  <input
                    v-model="formData.numeroDoc"
                    type="text"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder-neutral-dark transition-all"
                    placeholder="12345678"
                    required
                  >
                </div>
              </div>

              <!-- Condición IVA -->
              <div class="mt-3">
                <label class="block text-primary font-semibold text-xs mb-1.5">Condición IVA</label>
                <select
                  v-model="formData.condicionIVA"
                  class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                  required
                >
                  <option value="Consumidor Final">Consumidor Final</option>
                  <option value="Monotributista">Monotributista</option>
                  <option value="Responsable Inscripto">Responsable Inscripto</option>
                </select>
              </div>
            </div>

            <!-- Sección: Datos Personales -->
            <div class="pb-4 border-b border-gray-200">
              <h3 class="text-base font-bold text-primary mb-3 flex items-center gap-2">
                <svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                Datos Personales
              </h3>

              <div class="grid md:grid-cols-2 gap-3">
                <div>
                  <label class="block text-primary font-semibold text-xs mb-1.5">Nombre</label>
                  <input
                    v-model="formData.nombre"
                    type="text"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder-neutral-dark transition-all"
                    placeholder="Juan"
                    required
                  >
                </div>
                <div>
                  <label class="block text-primary font-semibold text-xs mb-1.5">Apellido</label>
                  <input
                    v-model="formData.apellido"
                    type="text"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder-neutral-dark transition-all"
                    placeholder="Pérez"
                    required
                  >
                </div>
              </div>
            </div>

            <!-- Sección: Dirección -->
            <div class="pb-4 border-b border-gray-200">
              <h3 class="text-base font-bold text-primary mb-3 flex items-center gap-2">
                <svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                Dirección
              </h3>

              <div class="grid md:grid-cols-4 gap-3 mb-3">
                <div class="md:col-span-2">
                  <label class="block text-primary font-semibold text-xs mb-1.5">Calle</label>
                  <input
                    v-model="formData.calle"
                    type="text"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder-neutral-dark transition-all"
                    placeholder="Av. Colón"
                    required
                  >
                </div>
                <div>
                  <label class="block text-primary font-semibold text-xs mb-1.5">Número</label>
                  <input
                    v-model="formData.numero"
                    type="text"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder-neutral-dark transition-all"
                    placeholder="123"
                    required
                  >
                </div>
                <div>
                  <label class="block text-primary font-semibold text-xs mb-1.5">Depto/Piso</label>
                  <input
                    v-model="formData.depto"
                    type="text"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder-neutral-dark transition-all"
                    placeholder="5B"
                  >
                </div>
              </div>

              <div class="grid md:grid-cols-2 gap-3 mb-3">
                <div>
                  <label class="block text-primary font-semibold text-xs mb-1.5">Barrio</label>
                  <input
                    v-model="formData.barrio"
                    type="text"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder-neutral-dark transition-all"
                    placeholder="Nueva Córdoba"
                    required
                  >
                </div>
                <div>
                  <label class="block text-primary font-semibold text-xs mb-1.5">Código Postal</label>
                  <input
                    v-model="formData.codigoPostal"
                    type="text"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder-neutral-dark transition-all"
                    placeholder="5000"
                    required
                  >
                </div>
              </div>

              <div class="grid md:grid-cols-2 gap-3">
                <div>
                  <label class="block text-primary font-semibold text-xs mb-1.5">Ciudad</label>
                  <input
                    v-model="formData.ciudad"
                    type="text"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder-neutral-dark transition-all"
                    placeholder="Córdoba"
                    required
                  >
                </div>
                <div>
                  <label class="block text-primary font-semibold text-xs mb-1.5">Provincia</label>
                  <input
                    v-model="formData.provincia"
                    type="text"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder-neutral-dark transition-all"
                    placeholder="Córdoba"
                    required
                  >
                </div>
              </div>
            </div>

            <!-- Sección: Contacto -->
            <div class="pb-4 border-b border-gray-200">
              <h3 class="text-base font-bold text-primary mb-3 flex items-center gap-2">
                <svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contacto
              </h3>

              <div class="grid md:grid-cols-2 gap-3">
                <div>
                  <label class="block text-primary font-semibold text-xs mb-1.5">Teléfono/Celular</label>
                  <input
                    v-model="formData.telefono"
                    type="tel"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder-neutral-dark transition-all"
                    placeholder="351 636 7311"
                    required
                  >
                </div>
                <div>
                  <label class="block text-primary font-semibold text-xs mb-1.5">Email</label>
                  <input
                    v-model="formData.email"
                    type="email"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 placeholder-neutral-dark transition-all"
                    placeholder="correo@ejemplo.com"
                    required
                  >
                </div>
              </div>
            </div>

            <!-- Sección: Pago y Entrega -->
            <div>
              <h3 class="text-base font-bold text-primary mb-3 flex items-center gap-2">
                <svg class="w-4 h-4 text-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Pago y Entrega
              </h3>

              <div class="grid md:grid-cols-2 gap-3">
                <div>
                  <label class="block text-primary font-semibold text-xs mb-1.5">Forma de Pago</label>
                  <select
                    v-model="formData.formaPago"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                    required
                  >
                    <option value="Efectivo">Efectivo</option>
                    <option value="Transferencia">Transferencia</option>
                    <option value="Tarjeta de Débito">Tarjeta de Débito</option>
                    <option value="Tarjeta de Crédito">Tarjeta de Crédito</option>
                  </select>
                </div>
                <div>
                  <label class="block text-primary font-semibold text-xs mb-1.5">Forma de Entrega</label>
                  <select
                    v-model="formData.formaEntrega"
                    class="w-full px-3 py-2 text-sm rounded-lg bg-neutral-light border-2 border-gray-200 text-primary focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-all"
                    required
                  >
                    <option value="Retira personalmente">Retira personalmente</option>
                    <option value="Envío a domicilio">Envío a domicilio</option>
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              class="w-full bg-success hover:bg-success/90 text-white font-bold py-3 rounded-xl transition-all shadow-medium hover:shadow-hard hover:scale-102 active:scale-98 flex items-center justify-center gap-2 mt-2"
            >
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Finalizar Pedido
            </button>
          </form>
        </div>

        <!-- Resumen -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-xl shadow-hard p-5 sticky top-24">
            <h3 class="text-lg font-bold text-primary mb-4">Resumen del Pedido</h3>

            <div class="space-y-2 mb-4 max-h-60 overflow-y-auto">
              <div v-for="item in cartStore.items" :key="`${item.id}-${item.colorSeleccionado}`" class="flex justify-between text-xs text-neutral-dark pb-2 border-b border-gray-100">
                <span class="font-medium">{{ item.cantidad }}x {{ item.nombre }}</span>
                <span class="font-bold text-accent">${{ (item.precio * item.cantidad).toLocaleString('es-AR') }}</span>
              </div>
            </div>

            <div class="border-t-2 border-accent/20 pt-3 flex justify-between items-center">
              <span class="text-primary font-bold">Total</span>
              <span class="text-xl font-black bg-gradient-to-r from-accent to-accent-dark bg-clip-text text-transparent">${{ cartStore.total.toLocaleString('es-AR') }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const formData = ref({ ...cartStore.customerData })

function finalizarPedido() {
  cartStore.updateCustomerData(formData.value)
  router.push('/confirmacion')
}
</script>