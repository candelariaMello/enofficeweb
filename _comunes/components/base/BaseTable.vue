<template>
  <div>
    <div class="bg-white shadow rounded-lg" :style="{ height }">
      <div 
        class="overflow-auto relative" 
        :class="{ 'min-h-[200px]': loading }"
        :style="bodyStyle"
      >
        <!-- Loading overlay -->        
        <div 
          v-if="loading" 
          class="absolute inset-0 bg-white bg-opacity-75 flex items-center justify-center z-10"
        >
          <div class="flex items-center">
            <i class="fas fa-spinner fa-spin text-2xl text-gray-500"></i>
            <span class="ml-2 text-gray-500">Cargando...</span>
          </div>
        </div>
        
        <table class="min-w-full table-auto">
          <thead class="bg-gray-50 sticky top-0 z-10">
            <tr>              
              <th 
                v-for="column in columns" 
                :key="column.key"
                class="px-3 py-2 text-xs font-medium text-gray-500 uppercase tracking-wider border-b"
                :class="[
                  column.align === 'end' ? 'text-right' : column.align === 'center' ? 'text-center' : 'text-left',
                  column.fixed ? 'sticky left-0 bg-gray-50 z-20' : ''
                ]"
                :style="getColumnStyle(column)"
              >
                {{ column.label || column.title }}
              </th>              
              <th v-if="$slots.actions" class="py-2 sticky right-0 bg-gray-50 z-20"></th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr 
              v-for="(item, index) in items" 
              :key="getItemKey(item, index)" 
              :class="{ 'bg-gray-50': index % 2 === 0 }"
              class="hover:bg-blue-50 cursor-pointer"
              @click="handleRowClick(item, $event)"
            >               
              <td 
                v-for="column in columns" 
                :key="column.key"
                class="px-3 py-1 text-sm border-b border-gray-100"
                :class="[
                  column.class,
                  column.align === 'end' ? 'text-right' : column.align === 'center' ? 'text-center' : 'text-left',
                  column.truncate ? 'whitespace-nowrap overflow-hidden text-ellipsis' : 'whitespace-normal',
                  column.fixed ? 'sticky left-0 bg-white z-10' : ''
                ]"
                :style="getColumnStyle(column)"
                :title="column.truncate ? item[column.key] : undefined"
              >
                <slot 
                  name="cell"
                  :item="item"
                  :header="column"
                  :value="item[column.key]"
                >
                  <slot 
                    :name="column.key" 
                    :item="item"
                    :value="item[column.key]"
                  >
                    {{ item[column.key] }}
                  </slot>
                </slot>
              </td>              
              <td v-if="$slots.actions" class="py-1 whitespace-nowrap text-sm text-center sticky right-0 bg-white z-10">
                <slot name="actions" :item="item"></slot>
              </td>
            </tr>
          </tbody>
        </table>

        <!-- No data -->
        <div v-if="!loading && items.length === 0" class="flex items-center justify-center py-12">
          <span class="text-gray-500">No hay datos disponibles</span>
        </div>
      </div>
    </div>

    <!-- Paginación (opcional) -->
    <div 
      v-if="showPagination" 
      class="px-4 py-3 flex items-center justify-between border-t border-gray-200 sm:px-6"
    >
      <!-- Vista móvil -->
      <div class="flex-1 flex justify-between sm:hidden">
        <BaseButton
          :disabled="pagina === 1"
          @click="$emit('update:pagina', pagina - 1)"
        >
          Anterior
        </BaseButton>
        <BaseButton
          :disabled="pagina === totalPaginas"
          @click="$emit('update:pagina', pagina + 1)"
        >
          Siguiente
        </BaseButton>
      </div>

      <!-- Vista desktop -->
      <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
        <div>
          <p class="text-sm text-gray-700">
            Mostrando
            <span class="font-medium">{{ inicio }}</span>
            a
            <span class="font-medium">{{ fin }}</span>
            de
            <span class="font-medium">{{ totalItems }}</span>
            resultados
          </p>
        </div>

        <div class="flex items-center space-x-4">
          <BaseSelect
            v-model="porPaginaLocal"
            :options="opcionesPorPagina.map(n => ({ value: Number(n), label: `${n} por página` }))"
            class="w-40"
          />

          <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px">
            <BaseButton
              :disabled="pagina === 1"
              icon="fas fa-chevron-left"
              title="Página anterior"
              @click="$emit('update:pagina', pagina - 1)"
            >
            </BaseButton>
            
            <span class="px-4 py-2 border-gray-300 bg-white text-gray-700">
              {{ pagina }} de {{ totalPaginas }}
            </span>
            
            <BaseButton
              :disabled="pagina === totalPaginas"
              icon="fas fa-chevron-right"
              title="Página siguiente"
              @click="$emit('update:pagina', pagina + 1)"
            >              
            </BaseButton>
          </nav>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Column {
  key: string;
  label?: string;
  title?: string;
  class?: string;
  truncate?: boolean;
  width?: string;
  minWidth?: string;
  maxWidth?: string;
  align?: 'start' | 'center' | 'end';
  fixed?: boolean;
}

const props = withDefaults(defineProps<{
  columns: Column[];
  items: any[];
  totalItems?: number;
  pagina?: number;
  porPagina?: number;
  opcionesPorPagina?: number[];
  loading?: boolean;
  height?: string;
  itemKey?: string | ((item: any) => string);
}>(), {
  opcionesPorPagina: () => [5, 10, 25, 50],
  itemKey: 'id'
});

const emit = defineEmits<{
  (e: 'update:pagina', value: number): void;
  (e: 'update:porPagina', value: number): void;
  (e: 'row-click', item: any, event?: Event): void;
}>();

const showPagination = computed(() => {
  return props.totalItems !== undefined && props.pagina !== undefined;
});

const bodyStyle = computed(() => {
  if (props.height) {
    const paginationHeight = showPagination.value ? '60px' : '0px';
    return {
      height: `calc(${props.height} - ${paginationHeight})`,
      overflowY: 'auto'
    };
  }
  return {};
});

const totalPaginas = computed(() => {
  if (!props.totalItems || !props.porPagina) return 1;
  return Math.ceil(props.totalItems / props.porPagina);
});

const inicio = computed(() => {
  if (!props.pagina || !props.porPagina) return 1;
  return ((props.pagina - 1) * props.porPagina) + 1;
});

const fin = computed(() => {
  if (!props.pagina || !props.porPagina || !props.totalItems) return props.items.length;
  return Math.min(props.pagina * props.porPagina, props.totalItems);
});

const porPaginaLocal = computed({
  get: () => props.porPagina || 10,
  set: (value) => {
    emit('update:porPagina', Number(value));
    emit('update:pagina', 1);
  }
});

const getColumnStyle = (column: Column) => {
  const styles: Record<string, string> = {};
  
  if (column.width) styles.width = column.width;
  if (column.minWidth) styles.minWidth = column.minWidth;
  if (column.maxWidth) styles.maxWidth = column.maxWidth;
  
  return styles;
};

const handleRowClick = (item: any, event: Event) => {
  emit('row-click', item, event);
};

const getItemKey = (item: any, index: number) => {
  if (typeof props.itemKey === 'function') {
    return props.itemKey(item);
  }
  return item[props.itemKey] ?? index;
};
</script>

<style scoped>
.sticky {
  box-shadow: 2px 0 4px rgba(0, 0, 0, 0.1);
}

thead th.sticky {
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}
</style>