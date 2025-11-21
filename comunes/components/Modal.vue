<template>
  <div v-if="modelValue" class="fixed z-50 inset-0 overflow-y-auto">
    <div class="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center">
      <!-- Overlay de fondo -->
      <div class="fixed inset-0 transition-opacity" aria-hidden="true">
        <div class="absolute inset-0 bg-gray-500 opacity-75"></div>
      </div>

      <!-- Contenido del modal -->
      <div :class="[
        'relative inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle',
        sizeClasses
      ]">
        <!-- Encabezado del modal -->
        <div class="bg-white px-4 pt-5 pb-4 sm:p-6 sm:pb-4">
          <h3 v-if="title" class="text-lg leading-6 font-medium text-gray-900 mb-4">
            {{ title }}
          </h3>
          
          <!-- Contenido del slot -->
          <slot></slot>
        </div>

        <!-- Botones de acción -->
        <div class="bg-gray-50 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse">
          <BaseButton
            v-if="showConfirm"
            variant="primary"
            @click="$emit('confirm')"
            :loading="loading"
            :disabled="loading"
            class="w-full sm:w-auto sm:ml-3"
          >
            {{ confirmText }}
          </BaseButton>
          <BaseButton
            variant="secondary"
            @click="handleCancel"
            :disabled="loading"
            class="mt-3 w-full sm:w-auto sm:mt-0"
          >
            {{ cancelText }}
          </BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  modelValue: boolean;
  title: string;
  confirmText?: string;
  cancelText?: string;
  showConfirm?: boolean;
  size?: 'sm' | 'lg' | 'xl' | '2xl';
  loading?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  confirmText: 'Guardar',
  cancelText: 'Cancelar',
  showConfirm: true,
  size: 'lg',
  loading: false
});

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'confirm': [];
  'cancel': [];
}>();

// Agregar método para manejar el cancel
const handleCancel = () => {
  emit('update:modelValue', false);
  emit('cancel');
};

const sizeClasses = computed(() => {
  switch (props.size) {
    case 'sm':
      return 'sm:max-w-sm sm:w-full';
    case 'lg':
      return 'sm:max-w-lg sm:w-full';
    case 'xl':
      return 'sm:max-w-4xl sm:w-full';
    case '2xl':
      return 'sm:max-w-7xl sm:w-full';
    default:
      return 'sm:max-w-lg sm:w-full';
  }
});
</script>