<template>
  <div class="container mx-auto px-4 py-8">
    <div class="max-w-3xl mx-auto">
      <div class="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center mb-6">
        <div class="w-20 h-20 bg-success rounded-full flex items-center justify-center mx-auto mb-4">
          <svg class="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 class="text-3xl font-bold text-white mb-2">¡Pedido generado con éxito! 🎉</h2>
        <p class="text-2xl font-mono text-accent-light mb-6">#{{ pedidoInfo.orderId }}</p>
        <p class="text-neutral-light mb-6">
          Si tu WhatsApp no se abrió de forma automática, hacé click en el siguiente botón para completar el envío de tu pedido.
        </p>
        <a 
          :href="whatsappLink"
          target="_blank"
          class="inline-flex items-center gap-2 bg-success hover:bg-green-600 text-white font-medium px-6 py-3 rounded-lg transition-colors"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
          </svg>
          Enviar por WhatsApp
        </a>
      </div>

      <div class="bg-white/10 backdrop-blur-md rounded-2xl p-8">
        <p class="text-neutral-light text-sm mb-4">{{ pedidoInfo.fecha }}</p>

        <div class="mb-6">
          <h3 class="text-white font-bold mb-3">Datos del cliente</h3>
          <p class="text-neutral-light">{{ cartStore.customerData.nombre }} {{ cartStore.customerData.apellido }}</p>
          <p class="text-neutral-light">{{ cartStore.customerData.telefono }}</p>
        </div>

        <div class="mb-6">
          <h3 class="text-white font-bold mb-3">Datos de entrega</h3>
          <p class="text-sm text-neutral-dark mb-1">Forma de entrega</p>
          <p class="text-neutral-light">{{ cartStore.customerData.formaEntrega }}</p>
        </div>

        <div class="mb-6">
          <h3 class="text-white font-bold mb-3">Datos de pago</h3>
          <p class="text-sm text-neutral-dark mb-1">Forma de pago</p>
          <p class="text-neutral-light">{{ cartStore.customerData.formaPago }}</p>
        </div>

        <div class="mb-6">
          <h3 class="text-white font-bold mb-3">Total</h3>
          <p class="text-2xl font-bold text-accent-light">${{ cartStore.total.toLocaleString('es-AR') }}</p>
        </div>

        <div>
          <h3 class="text-white font-bold mb-3">Productos</h3>
          <div class="space-y-4">
            <div v-for="item in cartStore.items" :key="`${item.id}-${item.colorSeleccionado}`">
              <p class="text-accent-light font-medium">{{ item.categoria }}</p>
              <p class="text-sm text-neutral-dark">{{ item.subcategoria }}</p>
              <div class="flex justify-between items-center mt-2">
                <div>
                  <p class="text-white">{{ item.nombre }}</p>
                  <p v-if="item.colorSeleccionado" class="text-sm text-neutral-light">{{ item.colorSeleccionado }}</p>
                  <p class="text-sm text-neutral-light">x{{ item.cantidad }}</p>
                </div>
                <p class="text-white font-bold">${{ (item.precio * item.cantidad).toLocaleString('es-AR') }}</p>
              </div>
            </div>
          </div>
        </div>

        <div class="mt-8 pt-6 border-t border-accent/30 flex gap-4">
          <button
            @click="nuevoCarrito"
            class="flex-1 bg-accent hover:bg-accent-dark text-white font-medium py-3 rounded-lg transition-colors"
          >
            Nuevo Pedido
          </button>
          <router-link
            to="/"
            class="flex-1 bg-primary hover:bg-primary-600 text-white text-center font-medium py-3 rounded-lg transition-colors"
          >
            Volver al Inicio
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCartStore } from '../stores/cart'

const router = useRouter()
const cartStore = useCartStore()

const pedidoInfo = ref({ message: '', orderId: '', fecha: '' })
const whatsappLink = ref('')

onMounted(() => {
  pedidoInfo.value = cartStore.generateWhatsAppMessage()
  
  // Reemplazar el número de WhatsApp por el de la empresa
  const numeroWhatsApp = '5493516367311' // Formato: código país + número
  const mensaje = encodeURIComponent(pedidoInfo.value.message)
  whatsappLink.value = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`
  
  // Abrir automáticamente WhatsApp
  setTimeout(() => {
    window.open(whatsappLink.value, '_blank')
  }, 500)
})

function nuevoCarrito() {
  cartStore.clearCart()
  router.push('/')
}
</script>
