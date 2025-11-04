const PrivateRoutes = {
  path: '/',
  meta: {
    requiresAuth: true
  },
  component: () => import('@/layouts/DefaultLayout.vue'),  
  children: [
    {
      name: 'Dashboard',
      path: '/',
      component: () => import('@/views/home/IndexView.vue')
    },
    {
      name: 'Cashflow',
      path: '/cashflow',
      component: () => import('@/views/cashflow/CashflowView.vue')
    },
    {
      name: 'Productos',
      path: '/analisis-productos',
      component: () => import('@/views/analisis/AnalisisArticuloView.vue')
    },
    {
      name: 'MediosDePago',
      path: '/analisis-mp',
      component: () => import('@/views/analisis/AnalisisMediosDePagoView.vue')
    },
    {
      name: 'Compras',
      path: '/analisis-compras',
      component: () => import('@/views/analisis/AnalisisComprasView.vue')
    }
  ]
};

export default PrivateRoutes;
