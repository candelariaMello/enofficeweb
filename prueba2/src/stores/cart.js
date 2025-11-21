import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const items = ref([])
  const sidebarOpen = ref(false)
  const customerData = ref({
    tipoDoc: 'DNI',
    numeroDoc: '',
    condicionIVA: 'Consumidor Final',
    nombre: '',
    apellido: '',
    calle: '',
    numero: '',
    depto: '',
    piso: '',
    barrio: '',
    codigoPostal: '',
    ciudad: '',
    provincia: '',
    telefono: '',
    email: '',
    formaPago: 'Efectivo',
    formaEntrega: 'Retira personalmente'
  })

  const total = computed(() => {
    return items.value.reduce((sum, item) => sum + (item.precio * item.cantidad), 0)
  })

  const itemCount = computed(() => {
    return items.value.reduce((sum, item) => sum + item.cantidad, 0)
  })

  function addItem(producto, cantidad = 1) {
    const existingItem = items.value.find(item => 
      item.id === producto.id && item.colorSeleccionado === producto.colorSeleccionado
    )

    if (existingItem) {
      existingItem.cantidad += cantidad
    } else {
      items.value.push({
        ...producto,
        cantidad
      })
    }
  }

  function removeItem(index) {
    items.value.splice(index, 1)
  }

  function updateQuantity(index, cantidad) {
    if (cantidad <= 0) {
      removeItem(index)
    } else {
      items.value[index].cantidad = cantidad
    }
  }

  function clearCart() {
    items.value = []
  }

  function updateCustomerData(data) {
    customerData.value = { ...customerData.value, ...data }
  }

  function openSidebar() {
    sidebarOpen.value = true
  }

  function closeSidebar() {
    sidebarOpen.value = false
  }

  function generateWhatsAppMessage() {
    const orderId = Math.random().toString(36).substring(2, 15).toUpperCase()
    const fecha = new Date().toLocaleString('es-AR', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    })

    let message = `_¡Hola! Te paso el resumen de mi pedido_\n\n`
    message += `*Pedido:* \`\`\`\`#${orderId}\`\`\`\`\n`
    message += `*Fecha:* ${fecha}\n`
    message += `*Nombre:* ${customerData.value.nombre} ${customerData.value.apellido}\n`
    message += `*Teléfono:* ${customerData.value.telefono}\n\n`
    message += `*Forma de pago:* ${customerData.value.formaPago}\n`
    message += `*Total:* $${total.value.toLocaleString('es-AR')}\n\n`
    message += `*Entrega:* ${customerData.value.formaEntrega}\n\n`
    message += `_Mi pedido es_\n\n`

    // Agrupar items por categoría
    const itemsByCategory = {}
    items.value.forEach(item => {
      if (!itemsByCategory[item.categoria]) {
        itemsByCategory[item.categoria] = []
      }
      itemsByCategory[item.categoria].push(item)
    })

    Object.keys(itemsByCategory).forEach(categoria => {
      message += `*${categoria}*\n`
      itemsByCategory[categoria].forEach(item => {
        message += `${item.cantidad}x ${item.nombre}`
        if (item.colorSeleccionado) {
          message += ` - ${item.colorSeleccionado}`
        }
        message += `: $${(item.precio * item.cantidad).toLocaleString('es-AR')}\n`
      })
      message += `\n`
    })

    message += `*TOTAL:* *$${total.value.toLocaleString('es-AR')}*\n\n`
    message += `_Espero tu respuesta para confirmar mi pedido_`

    return { message, orderId, fecha }
  }

  return {
    items,
    sidebarOpen,
    customerData,
    total,
    itemCount,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    updateCustomerData,
    openSidebar,
    closeSidebar,
    generateWhatsAppMessage
  }
})
