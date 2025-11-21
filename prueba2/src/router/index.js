import { createRouter, createWebHistory } from 'vue-router'
import Categorias from '../views/Categorias.vue'
import Productos from '../views/Productos.vue'
import ProductosView from '../views/ProductosView.vue'
import DetalleProducto from '../views/DetalleProducto.vue'
import Carrito from '../views/Carrito.vue'
import Checkout from '../views/Checkout.vue'
import Confirmacion from '../views/Confirmacion.vue'

const routes = [
  {
    path: '/',
    name: 'Categorias',
    component: Categorias
  },
  {
    path: '/categoria/:id',
    name: 'Productos',
    component: Productos
  },
  {
    path: '/categoria/:id/subcategoria/:subcategoria',
    name: 'ProductosView',
    component: ProductosView
  },
  {
    path: '/producto/:productoId',
    name: 'DetalleProducto',
    component: DetalleProducto
  },
  {
    path: '/carrito',
    name: 'Carrito',
    component: Carrito
  },
  {
    path: '/checkout',
    name: 'Checkout',
    component: Checkout
  },
  {
    path: '/confirmacion',
    name: 'Confirmacion',
    component: Confirmacion
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router