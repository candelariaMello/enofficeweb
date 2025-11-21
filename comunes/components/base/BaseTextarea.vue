<template>
  <div>
    <label v-if="label" class="block text-sm font-medium text-gray-700 mb-1">
      {{ label }}
    </label>
    <div class="relative">
      <textarea
        :value="modelValue"
        @input="handleInput"                     
        class="block w-full px-3 py-2 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] sm:text-sm rounded-md"
        :class="{ 
          'border-red-300': error,
          'resize-none': !resizable
        }"
        :placeholder="placeholder"
        :required="required"
        :rows="rows"
        :maxlength="maxLength"
      ></textarea>
      
      <!-- Contador de caracteres -->
      <div 
        v-if="maxLength" 
        class="absolute bottom-2 right-2 text-xs text-gray-500"
      >
        {{ modelValue.length }}/{{ maxLength }}
      </div>
    </div>
    <p v-if="error" class="mt-1 text-sm text-red-600">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  modelValue: string;
  label?: string;
  placeholder?: string;
  error?: string;
  required?: boolean;
  rows?: number;
  maxLength?: number;
  resizable?: boolean;
}>(), {
  rows: 4,
  resizable: true
});

const emit = defineEmits<{
  (e: 'update:modelValue', value: string): void;
}>();

const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value || '');
};
</script>