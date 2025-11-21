<template>
  <div class="min-h-screen bg-gradient-to-br from-primary to-primary-700">
    <Drawer :is-open="drawerOpen" @close="drawerOpen = false" />
    <CartSidebar />
    <Header
      @toggle-drawer="drawerOpen = !drawerOpen"
      @toggle-cart="cartStore.openSidebar()"
    />
    
    <main class="pb-8">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import Header from './components/layout/Header.vue'
import Drawer from './components/layout/Drawer.vue'
import CartSidebar from './components/carrito/CartSidebar.vue'
import { useCartStore } from './stores/cart'

const drawerOpen = ref(false)
const cartStore = useCartStore()
</script>