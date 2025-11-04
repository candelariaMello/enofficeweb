<template>
  <Modal
    :modelValue="modelValue"    
    title="Filtros avanzados"
    :confirmText="'Aplicar'"
    :cancelText="'Limpiar'"
    @confirm="aplicar"
    @cancel="limpiar"
    size="xl"
  >
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <BaseSelect
        :modelValue="filtrosLocales.empresaId"
        @update:modelValue="(value: number | null) => updateFiltro('empresaId', value)"
        :options="empresas"
        label="Empresa"
        placeholder="Seleccionar empresa"
        clearable
        :loading="loadingEmpresas"
      />
      
      <BaseSelect
        :modelValue="filtrosLocales.sucursalId"
        @update:modelValue="(value: number | null) => updateFiltro('sucursalId', value)"
        :options="sucursalesDisponibles"
        label="Sucursal"
        placeholder="Seleccionar sucursal"
        clearable
        :disabled="!filtrosLocales.empresaId"
        :loading="loadingSucursales"
      />      

      <BaseSelect
        :modelValue="filtrosLocales.rubroId"
        @update:modelValue="(value: number | null)=> updateFiltro('rubroId', value)"
        :options="rubros"
        label="Rubro"
        placeholder="Seleccionar rubro"
        clearable
        :loading="loadingRubros"
      />

      <BaseSelect
        :modelValue="filtrosLocales.subRubroId"
        @update:modelValue="(value: number | null) => updateFiltro('subRubroId', value)"
        :options="subRubrosDisponibles"
        label="Sub-Rubro"
        placeholder="Seleccionar sub-rubro"
        clearable
        :disabled="!filtrosLocales.rubroId"
        :loading="loadingSubRubros"
      />

      <BaseSelect
        :modelValue="filtrosLocales.marcaId"
        @update:modelValue="(value: number | null) => updateFiltro('marcaId', value)"
        :options="marcas"
        label="Marca"
        placeholder="Seleccionar marca"
        clearable
        :loading="loadingMarcas"
      />

      <BaseSelect
        :modelValue="filtrosLocales.modeloId"
        @update:modelValue="(value: number | null) => updateFiltro('modeloId', value)"
        :options="modelos"
        label="Modelo"
        placeholder="Seleccionar modelo"
        clearable:
        :loading="loadingModelos"
      />

      <BaseSelect
        :modelValue="filtrosLocales.estadoId"
        @update:modelValue="(value: number | null) => updateFiltro('estadoId', value)"
        :options="estados"
        label="Estado"
        placeholder="Seleccionar estado"
        clearable
        :loading="loadingEstados"
      />

      <BaseSelect
        :modelValue="filtrosLocales.condicionId"
        @update:modelValue="(value: number | null) => updateFiltro('condicionId', value)"
        :options="condiciones"
        label="Condición"
        placeholder="Seleccionar condición"
        clearable
        :loading="loadingCondiciones"
      />

      <BaseSelect
        :modelValue="filtrosLocales.familiaId"
        @update:modelValue="(value: number | null) => updateFiltro('familiaId', value)"
        :options="familias"
        label="Familia"
        placeholder="Seleccionar familia"
        clearable
        :loading="loadingFamilias"
      />

      <BaseInput
        v-model="filtrosLocales.numeroSerie"
        label="Número de Serie"
        placeholder="Buscar por N° serie"
        clearable
      />

      <BaseInput
        v-model="filtrosLocales.etiqueta"
        label="Etiqueta"
        placeholder="Buscar por etiqueta"
        clearable
      />

      <BaseSelect
        :modelValue="filtrosLocales.productoId"
        @update:modelValue="(value: number | null) => updateFiltro('productoId', value)"
        :options="productos"
        label="Producto"
        placeholder="Seleccionar producto"
        clearable
        :loading="loadingProductos"
      />
    </div>
  </Modal>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import type { FiltrosBienes } from '@/types/bienes';
import Modal from '@/components/Modal.vue';
import { useEmpresas } from '@/composables/useEmpresas';
import { useProductos } from '@/composables/useProductos';
import { useSucursales } from '@/composables/useSucursales';
import { useParametros } from '@/composables/useParametros';
import { TipoParametro } from '@/types/parametros';

const { empresas, isLoading: loadingEmpresas } = useEmpresas();
const { sucursales, isLoading: loadingSucursales } = useSucursales();
const { parametros: familias, isLoading: loadingFamilias } = useParametros(TipoParametro.Familia);
const { parametros: rubros, isLoading: loadingRubros } = useParametros(TipoParametro.Rubro);
const { parametros: subRubros, isLoading: loadingSubRubros } = useParametros(TipoParametro.SubRubro);
const { parametros: marcas, isLoading: loadingMarcas } = useParametros(TipoParametro.Marca);
const { parametros: modelos, isLoading: loadingModelos } = useParametros(TipoParametro.Modelo);
const { parametros: estados, isLoading: loadingEstados } = useParametros(TipoParametro.Estado);
const { parametros: condiciones, isLoading: loadingCondiciones } = useParametros(TipoParametro.Condicion);
const { productos, isLoading: loadingProductos } = useProductos();

interface Props {
  modelValue: boolean;
  filtros: FiltrosBienes;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'update:filtros': [value: FiltrosBienes];
  'aplicar': [];  
}>();

const filtrosLocales = ref({ ...props.filtros });

// Computed para filtrar sucursales según empresa seleccionada
const sucursalesDisponibles = computed(() => 
  sucursales.value?.filter(s => !filtrosLocales.value.empresaId || s.empresaId === Number(filtrosLocales.value.empresaId)) || []
);

const subRubrosDisponibles = computed(() => 
  subRubros.value?.filter(sr => !filtrosLocales.value.rubroId || sr.parametroBaseId === Number(filtrosLocales.value.rubroId)) || []
);

const aplicar = () => {
  emit('update:filtros', filtrosLocales.value);
  emit('aplicar');
  emit('update:modelValue', false);
};

const limpiar = () => {
  filtrosLocales.value = {
    busqueda: '',
    empresaId: null,
    sucursalId: null,    
    marcaId: null,
    modeloId: null,
    estadoId: null,
    condicionId: null,
    familiaId: null,
    rubroId: null,
    subRubroId: null,
    numeroSerie: '',
    etiqueta: '',
    productoId: null
  };
  emit('update:filtros', filtrosLocales.value);
  emit('aplicar');
  emit('update:modelValue', false);
};

const updateFiltro = <T extends keyof FiltrosBienes>(key: T, value: FiltrosBienes[T] | null) => {
  filtrosLocales.value = {
    ...filtrosLocales.value,
    [key]: value
  };
  
  // Si cambia la empresa, resetear sucursal
  if (key === 'empresaId') {
    filtrosLocales.value.sucursalId = null;
  }
  
  // Si cambia el rubro, resetear sub-rubro
  if (key === 'rubroId') {
    filtrosLocales.value.subRubroId = null;
  }
};
</script>