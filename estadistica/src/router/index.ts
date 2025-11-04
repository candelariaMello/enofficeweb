import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@common/stores/auth';
import { Rol } from '@/types/usuarios';
import privateRoutes from './private';
import publicRoutes from './public';

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/:pathMatch(.*)*',
      component: () => import('@/views/pages/NotFound.vue')
    },
    privateRoutes,
    publicRoutes
  ]
});

router.beforeEach((to, _from, next) => {
  const authStore = useAuthStore();
  const requiresAuth = to.matched.some(record => record.meta.requiresAuth);
  const requiresAdmin = to.matched.some(record => record.meta.requiresAdmin);

  if (requiresAuth && (!authStore.token || !authStore.user)) {
    authStore.logout();
    next('/login');
  } else if (requiresAdmin && authStore.user?.rol !== Rol.Admin) {
    next('/');
  } else {
    next();
  }
});

export default router;