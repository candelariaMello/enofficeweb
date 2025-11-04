const PublicRoutes = {  
  path: '/',
  meta: {
    requiresAuth: false
  },
  children: [
    {
      name: 'login',
      path: '/login',
      component: () => import('@/views/auth/LoginView.vue'),
    }
  ]
};

export default PublicRoutes;