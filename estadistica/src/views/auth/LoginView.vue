<template>
  <div class="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-primary to-primary-600 px-4">
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <div class="absolute -top-32 -right-32 w-96 h-96 rounded-full bg-white/5"></div>
      <div class="absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-white/5"></div>
    </div>

    <div class="relative z-10 w-full max-w-md bg-white rounded-2xl p-10 shadow-hard sm:p-8">
      <div class="text-center mb-8">
        <div class="h-24 flex items-center justify-center mb-4">
          <img 
            src="@common/assets/images/logo/enseiBackground.png" 
            alt="Logo" 
            class="h-40 w-auto object-contain"
          />        
        </div>
        
        <h1 class="text-3xl font-bold text-primary mb-3">
          ENSEI SOFTWARE
        </h1>
        
        <div class="w-full h-0.5 bg-primary mb-3"></div>
        
        <p class="text-neutral-dark text-sm">
          Sistema de Gestión Financiera
        </p>
      </div>

      <form class="space-y-5" @submit.prevent="handleLogin">
        <div>
          <BaseInput
            v-model="username"
            label="Usuario"
            required
            icon="fas fa-user"
            placeholder="Ingrese su usuario"
          />
        </div>

        <div>
          <BaseInput
            v-model="password"
            label="Contraseña"
            type="password"
            required
            icon="fas fa-lock"
            placeholder="••••••••"
          />
        </div>

        <BaseButton
          type="submit"
          class="w-full mt-6"
          size="lg"
          :disabled="!username || !password"
          :loading="isLoading"
        >
          Iniciar Sesión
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