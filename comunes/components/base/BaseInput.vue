<template>
  <div>
    <label v-if="label" class="block text-sm font-medium text-gray-700 mb-1">
      {{ label }}
    </label>
    <div class="relative">
      <div class="relative">
        <input
          :type="type"
          :value="modelValue"
          @input="handleInput"             
          class="block w-full pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] sm:text-sm rounded-md"
          :class="{ 
            'border-red-300': error,
            'pl-3': !icon,
            'pl-11': icon,
            'pr-10': clearable || $slots.append
          }"
          :placeholder="placeholder"
          :required="required"
        />
        
        <!-- Icono izquierdo -->
        <div
          v-if="icon"
          class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
        >
          <i :class="[icon, 'text-gray-400']"></i>
        </div>

        <!-- Botón Clear -->
        <button
          v-if="modelValue && clearable"
          type="button"
          @click="clearValue"
          class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
        >
          <i class="fas fa-times-circle"></i>
        </button>

        <!-- Slot para contenido adicional a la derecha -->
        <div
          v-if="$slots.append"
          class="absolute inset-y-0 right-0 pr-3 flex items-center"
        >
          <slot name="append"></slot>
        </div>
      </div>
    </div>
    <p v-if="error" class="mt-1 text-sm text-red-600">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: string;
  label?: string;
  type?: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
  icon?: string;
  clearable?: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
  (e: 'input', value: string): void;
}>();

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value || '');
};

const clearValue = () => {
  emit('update:modelValue', '');
  emit('input', '');
};
</script>