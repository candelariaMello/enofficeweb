<template>
  <div class="flex items-center">
    <label class="inline-flex items-center cursor-pointer">
      <input
        type="checkbox"
        :checked="modelValue"
        @change="handleChange"
        class="h-4 w-4 text-primary border-gray-300 rounded focus:ring-primary"        
      />
      <span class="ml-2 text-gray-700">{{ label }}</span>
    </label>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  modelValue: boolean;
  label?: string;
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
}>();

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.checked);
};
</script>