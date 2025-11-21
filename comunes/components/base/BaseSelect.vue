<template>
  <div>
    <label v-if="label" class="block text-sm font-medium text-gray-700 mb-1">
      {{ label }}
    </label>
    <div class="relative">
      <!-- Search input with dropdown -->
      <div v-if="showSearch" class="relative">
        <input
          type="text"
          v-model="searchQuery"
          @focus="showDropdown = true"
          class="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] sm:text-sm rounded-md"
          :placeholder="`Buscar en ${label || 'opciones'}...`"
        />
        
        <!-- Dropdown for filtered options -->
        <div 
          v-if="showDropdown && filteredOptions.length > 0" 
          class="absolute z-50 w-full mt-1 bg-white rounded-md shadow-lg max-h-60 overflow-auto"
        >
          <ul class="py-1">
            <li
              v-for="option in filteredOptions"
              :key="option.value"
              @click="selectOption(option)"
              class="px-3 py-2 hover:bg-gray-100 cursor-pointer text-sm"
            >
              {{ option.label }}
            </li>
          </ul>
        </div>
      </div>

      <!-- Regular select when not searching -->
      <select
        v-show="!showSearch"
        :value="modelValue ?? ''"
        @change="handleChange"
        class="block w-full pl-3 pr-10 py-2 text-base border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)] focus:border-[var(--color-primary)] sm:text-sm rounded-md"
        :class="{ 'border-red-300': error, 'bg-gray-50': loading || disabled, 'cursor-not-allowed': disabled, }"
        :required="required"
        :disabled="loading || disabled"
      >
        <option value="">{{ loading ? 'Cargando...' : placeholder }}</option>
        <option
          v-for="option in options"
          :key="option.value"
          :value="option.value"
        >
          {{ option.label }}
        </option>
      </select>

      <!-- Toggle search button -->
      <button 
        v-if="options.length > 10 && !disabled"
        type="button"
        @click="toggleSearch"
        class="absolute inset-y-0 right-8 pr-3 flex items-center text-gray-400 hover:text-gray-600"
      >
        <i :class="showSearch ? 'fas fa-times' : 'fas fa-search'"></i>
      </button>

      <!-- Loading Spinner -->
      <div
        v-if="loading"
        class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none"
      >
        <i class="fas fa-spinner fa-spin text-gray-400"></i>
      </div>

      <!-- Botón Clear -->
      <button
        v-else-if="modelValue && clearable"
        type="button"
        @click="clearValue"
        class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
      >
        <i class="fas fa-times-circle"></i>
      </button>
    </div>
    <p v-if="error" class="mt-1 text-sm text-red-600">
      {{ error }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';

interface SelectOption {
  value: string | number;
  label: string;
}

const props = defineProps<{
  modelValue: string | number | null;
  label?: string;
  placeholder?: string;
  options: SelectOption[];
  error?: string;
  required?: boolean;
  clearable?: boolean;
  loading?: boolean;
  disabled?: boolean;
}>();

const emit = defineEmits<{
  (e: 'update:modelValue', value: string | number | null): void;
  (e: 'change', value: string | number | null): void;
}>();

const showSearch = ref(false);
const showDropdown = ref(false);
const searchQuery = ref('');

const filteredOptions = computed(() => {
  if (!searchQuery.value) return props.options;
  const query = searchQuery.value.toLowerCase();
  return props.options.filter(option => 
    option.label.toLowerCase().includes(query)
  );
});

const selectOption = (option: SelectOption) => {
  emit('update:modelValue', option.value);
  emit('change', option.value);
  showSearch.value = false;
  showDropdown.value = false;
  searchQuery.value = '';
};

// Close dropdown when clicking outside
const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement;
  if (!target.closest('.relative')) {
    showDropdown.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});

const handleChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  emit('update:modelValue', target.value || null);
  emit('change', target.value || null);
};

const clearValue = () => {
  emit('update:modelValue', null);
  emit('change', null);
};

const toggleSearch = () => {
  showSearch.value = !showSearch.value;
  if (!showSearch.value) {
    searchQuery.value = '';
  }
};
</script>