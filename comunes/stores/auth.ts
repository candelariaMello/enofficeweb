import { defineStore } from 'pinia';
import { ref } from 'vue';
import type { User } from '@/types/auth';
import { login as loginService } from '@common/services/auth.service';

export const useAuthStore = defineStore('auth', () => {
  // Inicializamos el usuario desde localStorage
  const user = ref<User | null>(JSON.parse(localStorage.getItem('user') || 'null'));
  const token = ref<string | null>(localStorage.getItem('token'));

  async function login(username: string, password: string) {
    const response = await loginService(username, password);
    token.value = response.token;
    user.value = {
      id: response.id,
      username: response.nombre,
      rol: 1
    };
    // Guardamos tanto el token como el usuario en localStorage
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(user.value));
  }

  function logout() {
    user.value = null;
    token.value = null;
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }

  return {
    user,
    token,
    login,
    logout,
  };
});