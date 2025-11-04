<template>
  <Modal
    :modelValue="modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    title="Historial del bien de uso"
    cancelText="Cerrar"
    :showConfirm="false"
    size="2xl"
  >
    <div class="space-y-4">
      <BaseTable
        :columns="columns"
        :items="historial"
        :total-items="historial.length"
        v-model:pagina="paginacion.pagina"
        v-model:porPagina="paginacion.porPagina"
      >
        <template #fechaAlta="{ item }">
          {{ formatDate(item.fechaAlta, { showTime: true }) }}
        </template>
      </BaseTable>
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Modal from '@/components/Modal.vue';
import type { BienDeUsoEstadoHistorial } from '@/types/bienes';
import { Paginacion } from '@/types/paginacion';
import { formatDate } from '@/utils/dates';

defineProps<{
  modelValue: boolean;
  historial: BienDeUsoEstadoHistorial[];
  loading: boolean;
}>();

defineEmits<{
  'update:modelValue': [value: boolean];
}>();

const paginacion = ref(Paginacion.crear());

const columns = [
  { key: 'estadoNombre', label: 'Condición' },
  { key: 'numeroSerie', label: 'Nro. Serie' },
  { key: 'etiqueta', label: 'Etiqueta' },
  { key: 'observaciones', label: 'Observaciones' },
  { key: 'fechaAlta', label: 'Fecha' },
  { key: 'numeroInventario', label: 'Nro. Inventario' },
  { key: 'creadoPor', label: 'Usuario' }
];
</script>