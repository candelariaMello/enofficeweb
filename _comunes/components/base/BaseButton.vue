<template>
  <button
    :type="type"
    :title="title"
    :disabled="disabled || loading"
    :style="variantStyles[variant]"
    :class="[
      'inline-flex items-center justify-center rounded-md border font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 sm:text-sm transition-all duration-200',
      sizeClasses[size],
      { 'opacity-75 cursor-not-allowed': disabled || loading }
    ]"
    @click="$emit('click')"
  >
    <i v-if="loading" class="fas fa-spinner fa-spin" :class="{ 'mr-2': hasContent }"></i>
    <i v-else-if="icon" :class="[icon, { 'mr-2': hasContent }]"></i>
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
import { computed, useSlots } from 'vue';

interface Props {
  variant?: 'primary' | 'secondary' | 'danger' | 'link';
  size?: 'sm' | 'md' | 'lg';
  type?: 'button' | 'submit';
  icon?: string;
  title?: string;
  disabled?: boolean;
  loading?: boolean;
}

withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  title: '',
  disabled: false,
  loading: false
});

// Usando estilos inline para garantizar que se apliquen
const variantStyles = {
  primary: {
    backgroundColor: 'rgb(226, 113, 26)',
    color: 'white',
    borderColor: 'transparent'
  },
  secondary: {
    backgroundColor: 'white',
    color: 'rgb(55, 65, 81)',
    borderColor: 'rgb(209, 213, 219)'
  },
  danger: {
    backgroundColor: 'rgb(220, 38, 38)',
    color: 'white',
    borderColor: 'transparent'
  },
  link: {
    backgroundColor: 'transparent',
    color: 'rgb(226, 113, 26)',
    borderColor: 'transparent',
    boxShadow: 'none'
  }
};

const sizeClasses = {
  sm: 'px-2.5 py-1.5 text-xs',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base'
};

const slots = useSlots();
const hasContent = computed(() => !!slots.default?.());

defineEmits(['click']);
</script>