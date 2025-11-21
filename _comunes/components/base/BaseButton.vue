<template>
  <button
    :type="type"
    :title="title"
    :disabled="disabled || loading"
    :class="[
      'inline-flex items-center justify-center rounded-md border font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 transition-all duration-200',
      variantClasses[variant],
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

const variantClasses = {
  primary: 'bg-primary text-white border-transparent hover:bg-primary-600 focus:ring-primary',
  secondary: 'bg-white text-neutral-dark border-gray-300 hover:bg-neutral-light focus:ring-primary',
  danger: 'bg-danger text-white border-transparent hover:bg-red-700 focus:ring-danger',
  link: 'bg-transparent text-primary border-transparent shadow-none hover:text-primary-600 focus:ring-primary'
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