<script setup lang="ts">
import { ref, computed } from 'vue';
import type { ICashflowDetail  } from '@/types/cashflow';
import { dateChangeFormat, formatNumber } from '@common/utils/formatters';
import { cashflowService } from '@/services/cashflow.service';

const loading = ref(false);
const total = ref(0);
const titulo = ref('');
const detailData = ref<ICashflowDetail[]>([]);

// Paginación
const currentPage = ref(1);
const itemsPerPage = ref(10);
const totalItems = ref(0);

const detailHeaders: Array<any> = [
  { key: 'Fecha', title: 'Fecha', align: 'start' },
  { key: 'Nota', title: 'Nota', align: 'start' },
  { key: 'Monto', title: 'Monto', align: 'end' }
];

const loadDetails = async (consulta, concepto: string) => {
  titulo.value = concepto;
  detailData.value = [];
  loading.value = true;
  currentPage.value = 1;

  const data = await cashflowService.getCashflowDetails(consulta);

  total.value = data.reduce((sum, item) => sum + item.Monto, 0);
  totalItems.value = data.length;
  detailData.value = data;

  loading.value = false;
};

const formatCell = (value, columna: string) => {
  if (columna == 'Fecha') {
    return dateChangeFormat(value.substring(0, 10), 'YYYY-MM-DD', 'DD/MM/YYYY');
  }
  return formatNumber(value);
};

// Computed para datos paginados
const paginatedData = computed(() => {
  const start = (currentPage.value - 1) * itemsPerPage.value;
  const end = start + itemsPerPage.value;
  return detailData.value.slice(start, end);
});

defineExpose({
  loadDetails
});
</script>

<template>
  <div class="w-full max-w-4xl mx-auto">
    <!-- Header -->
    <div class="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <h3 class="text-lg font-medium text-gray-900">{{ titulo }}</h3>      
    </div>

    <!-- Content -->
    <div class="px-0">
      <!-- Tabla con BaseTable -->
      <BaseTable
        :columns="detailHeaders"
        :items="paginatedData"
        :loading="loading"
        :total-items="totalItems"
        :pagina="currentPage"
        :por-pagina="itemsPerPage"
        @update:pagina="currentPage = $event"
        @update:por-pagina="itemsPerPage = $event"
        height="400px"
      >
        <template #cell="{ item, header }">
          <div
            :class="[
              'px-2 py-1',
              header.align === 'end' ? 'text-right' : header.align === 'start' ? 'text-left' : 'text-center'
            ]"
          >
            {{ formatCell(item[header.key], header.key) }}
          </div>
        </template>
      </BaseTable>
    </div>

    <!-- Footer -->
    <div class="bg-gray-50 border-t border-gray-200 px-6 py-4 flex items-center justify-between">
      <div class="text-lg font-bold text-gray-900">
        Total: {{ formatNumber(total) }}
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Estilos específicos para la tabla */
:deep(.base-table) {
  font-size: 0.78rem;
}

:deep(.base-table thead th) {
  background-color: var(--color-primary);
  color: white;
}

/* Hacer la tabla responsive */
@media (max-width: 768px) {
  .min-w-full {
    min-width: 100%;
  }
  
  .px-6 {
    padding-left: 1rem;
    padding-right: 1rem;
  }
}
</style>
