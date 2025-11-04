<template>
  <div class="min-h-screen flex items-center justify-center bg-neutral-light px-4">
    <div class="max-w-md w-full bg-white p-4 sm:p-8 rounded-lg shadow-lg">
      <!-- Logo y encabezado -->
      <div class="text-center">
        <img 
          src="@common/assets/images/logo/logo_large.png" 
          alt="Logo" 
          class="h-16 w-auto mx-auto"
        />
        <h2 class="mt-6 text-lg font-semibold text-neutral-dark">
          Iniciar Sesión
        </h2>
      </div>

      <!-- Formulario -->
      <form class="mt-8 space-y-6" @submit.prevent="handleLogin">
        <div class="space-y-4">
          <!-- Campo Usuario -->
          <BaseInput
            v-model="username"
            label="Usuario"
            required
            icon="fas fa-user"
            placeholder="Ingrese su usuario"
          />

          <!-- Campo Contraseña -->
          <BaseInput
            v-model="password"
            label="Contraseña"
            type="password"
            required
            icon="fas fa-lock"
            placeholder="Ingrese su contraseña"
          />
        </div>

        <!-- Botón de envío -->
        <BaseButton
          type="submit"
          class="w-full"
          size="lg"
          :disabled="!username || !password"
          :loading="isLoading"
        >
          {{ isLoading ? 'Iniciando sesión...' : 'Iniciar sesión' }}
        </BaseButton>        
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@common/stores/auth';
import { notificationService } from '@/services/notification.service';

const router = useRouter();
const authStore = useAuthStore();

const username = ref('');
const password = ref('');
const isLoading = ref(false);

async function handleLogin() {
  if (!username.value || !password.value) return;

  isLoading.value = true;
  try {        
    await authStore.login(username.value, password.value);
    router.push('/');
    notificationService.success('Inicio de sesión exitoso');
  } catch (error) {
    console.error('Error de login:', error);    
  } finally {
    isLoading.value = false;
  }
}
</script>