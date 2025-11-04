<template>
  <transition
    enter-active-class="transform ease-out duration-300 transition"
    enter-from-class="translate-y-2 opacity-0 sm:translate-y-0 sm:translate-x-2"
    enter-to-class="translate-y-0 opacity-100 sm:translate-x-0"
    leave-active-class="transition ease-in duration-100"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="show"
      :class="[
        'pointer-events-auto w-full max-w-sm overflow-hidden rounded-lg shadow-lg ring-1 ring-black ring-opacity-5',
        typeClasses
      ]"
    >
      <div class="p-4">
        <div class="flex items-start">
          <div class="flex-shrink-0">
            <!-- Iconos de FontAwesome según el tipo -->
            <i v-if="type === 'success'" class="fas fa-check-circle text-xl"></i>
            <i v-else-if="type === 'error'" class="fas fa-times-circle text-xl"></i>
            <i v-else-if="type === 'warning'" class="fas fa-exclamation-triangle text-xl"></i>
            <i v-else class="fas fa-info-circle text-xl"></i>
          </div>
          <div class="ml-3 w-0 flex-1 pt-0.5">
            <p v-if="title" class="text-sm font-medium">{{ title }}</p>
            <p class="mt-1 text-sm">{{ message }}</p>
          </div>
          <div class="ml-4 flex-shrink-0 flex">
            <button
              @click="closeToast"
              class="inline-flex rounded-md text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <span class="sr-only">Cerrar</span>
              <i class="fas fa-times"></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script lang="ts">
import { computed, defineComponent } from 'vue';
import type { PropType } from 'vue';
import type { NotificationType } from '@/services/notification.service';


export default defineComponent({
  name: 'ToastNotification',
  props: {
    show: {
      type: Boolean,
      default: false
    },
    type: {
      type: String as PropType<NotificationType>,
      default: 'info',
      validator: (value: string): boolean => ['success', 'error', 'warning', 'info'].includes(value)
    },
    message: {
      type: String,
      required: true
    },
    title: {
      type: String,
      default: ''
    },
    duration: {
      type: Number,
      default: 3000
    },
    autoClose: {
      type: Boolean,
      default: true
    }
  },
  emits: ['close'],
  setup(props, { emit }) {
    const typeClasses = computed(() => {
      switch (props.type) {
        case 'success':
          return 'bg-green-50 text-green-800';
        case 'error':
          return 'bg-red-50 text-red-800';
        case 'warning':
          return 'bg-yellow-50 text-yellow-800';
        case 'info':
        default:
          return 'bg-blue-50 text-blue-800';
      }
    });

    let timer: number | null = null;

    if (props.autoClose && props.duration > 0) {
      timer = window.setTimeout(() => {
        closeToast();
      }, props.duration);
    }

    const closeToast = () => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      emit('close');
    };

    return {
      typeClasses,
      closeToast
    };
  }
});
</script>