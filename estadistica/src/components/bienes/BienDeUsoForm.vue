<template>
  <Modal
    :modelValue="modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    :title="localBien.id ? 'Editar Bien de Uso' : 'Agregar Bien de Uso'"
    :confirmText="isLoading ? 'Guardando...' : 'Guardar'"
    @confirm="handleSubmit"
    size="xl"
    :loading="isLoading"
  >
    <form ref="form" @submit.prevent="handleSubmit" class="space-y-4">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Campos básicos -->


        <BaseSelect
          :modelValue="localBien.empresaId"
          @update:modelValue="onEmpresaChange"
          :options="empresas"
          label="Empresa"
          placeholder="Seleccionar empresa"
          required
          :loading="loadingEmpresas"
        />

        <BaseSelect
          :modelValue="localBien.sucursalId"
          @update:modelValue="(value: number | null) => updateField('sucursalId', value)"
          :options="sucursalesDisponibles"
          label="Sucursal"
          placeholder="Seleccionar sucursal"
          required
          :disabled="!localBien.empresaId"
          :loading="loadingSucursales"
        />

        <BaseInput
          :modelValue="localBien.ubicacion"
          @update:modelValue="(value: string | '') => updateField('ubicacion', value)"
          label="Ubicación física"
        />

        <BaseInput
          :modelValue="localBien.numeroOtros"
          @update:modelValue="(value: string) => updateField('numeroOtros', value)"
          label="Número de Otros"
        />

        <BaseInput
          :modelValue="localBien.numeroSerie"
          @update:modelValue="(value: string) => updateField('numeroSerie', value)"
          label="Número de Serie"
          required
        />        

        <BaseInput
          :modelValue="localBien.etiqueta"
          @update:modelValue="(value: string) => updateField('etiqueta', value)"
          label="Etiqueta"
        />                

        <div class="flex gap-2 items-end">
          <BaseSelect
            :modelValue="localBien.productoId"
            @update:modelValue="(value: number | null) => updateField('productoId', value)"
            :options="productos"
            label="Producto"
            placeholder="Seleccionar producto"
            required
            :loading="loadingProducto"
            class="flex-1"
          />
        </div>        
        
        <div class="flex gap-2 items-end">
          <BaseSelect
            :modelValue="localBien.marcaId"
            @update:modelValue="onMarcaChange"
            :options="marcas"
            label="Marca"
            placeholder="Seleccionar marca"
            required
            :loading="loadingMarcas"
            class="flex-1"
          />
          <BaseButton
            variant="secondary"
            icon="fas fa-plus"
            @click="abrirModalParametro(TipoParametro.Marca)"
            class="mb-1 flex items-center justify-center"
            title="Agregar nueva marca"
          />
        </div>

        <div class="flex gap-2 items-end">
          <BaseSelect
            :modelValue="localBien.modeloId"
            @update:modelValue="(value: number | null) => updateField('modeloId', value)"
            :options="modelosDisponibles"
            label="Modelo"
            placeholder="Seleccionar modelo"
            required
            :loading="loadingModelos"
            class="flex-1"
            :disabled="!localBien.marcaId"
          />
          <BaseButton
            variant="secondary"
            icon="fas fa-plus"
            @click="abrirModalParametro(TipoParametro.Modelo)"
            class="mb-1 flex items-center justify-center"
            title="Agregar nuevo modelo"
          />
        </div>

        <!-- Estado -->
        <div class="flex gap-2 items-end">
          <BaseSelect
            :modelValue="localBien.estadoId"
            @update:modelValue="(value: number | null) => updateField('estadoId', value)"
            :options="estados"
            label="Estado físico"
            placeholder="Seleccionar estado"
            required
            :loading="loadingEstados"
            class="flex-1"
          />
          <BaseButton
            variant="secondary"
            icon="fas fa-plus"
            @click="abrirModalParametro(TipoParametro.Estado)"
            class="mb-1 flex items-center justify-center"
            title="Agregar nuevo estado"
          />
        </div>

        <div class="flex gap-2 items-end">
          <BaseSelect
            :modelValue="localBien.condicionId"
            @update:modelValue="(value: number | null) => updateField('condicionId', value)"
            :options="condiciones"
            label="Condición"
            placeholder="Seleccionar condición"
            required
            :loading="loadingCondiciones"
            class="flex-1"
          />
          <BaseButton
            variant="secondary"
            icon="fas fa-plus"
            @click="abrirModalParametro(TipoParametro.Condicion)"
            class="mb-1 flex items-center justify-center"
            title="Agregar nueva condición"
          />
        </div>              

        <BaseTextarea
          :modelValue="localBien.observaciones"
          @update:modelValue="(value: string) => updateField('observaciones', value)"
          label="Observaciones"
          :rows="3"
          :MaxLength="500"
          class="md:col-span-2"
        />
      </div>
    </form>
  </Modal>

  <!-- Agregar el modal de parámetros -->
  <ParametroForm
    v-if="mostrarModalParametro"
    v-model="mostrarModalParametro"
    :parametro="nuevoParametro"    
    :marcas-options="marcasOptions"
    :rubros-options="[]"    
    @saved="onParametroGuardado"
  />
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue';
import type { BienDeUso } from '@/types/bienes';
import Modal from '@/components/Modal.vue';
import { useEmpresas } from '@/composables/useEmpresas';
import { useSucursales } from '@/composables/useSucursales';
import { useParametros } from '@/composables/useParametros';
import { useProductos } from '@/composables/useProductos';
import { Parametro, TipoParametro } from '@/types/parametros';
import ParametroForm from '@/components/parametros/ParametroForm.vue';

interface Props {
  modelValue: boolean;
  bien: Partial<BienDeUso>;
}

const props = defineProps<Props>();
const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'submit': [bien: Partial<BienDeUso>, setLoading: (loading: boolean) => void];
}>();

const { empresas, isLoading: loadingEmpresas } = useEmpresas();
const { sucursales, isLoading: loadingSucursales } = useSucursales();
const { parametros: marcas, isLoading: loadingMarcas, loadParametros: loadMarcas } = useParametros(TipoParametro.Marca);
const { parametros: modelos, isLoading: loadingModelos, loadParametros: loadModelos } = useParametros(TipoParametro.Modelo);
const { parametros: estados, isLoading: loadingEstados, loadParametros: loadEstados } = useParametros(TipoParametro.Estado);
const { parametros: condiciones, isLoading: loadingCondiciones, loadParametros: loadCondiciones } = useParametros(TipoParametro.Condicion);
const { productos, isLoading: loadingProducto } = useProductos();

const form = ref<HTMLFormElement | null>(null);

const defaultBien: Partial<BienDeUso> = {    
  numeroSerie: '',
  numeroOtros: '',
  etiqueta: '',
  ubicacion: '',
  observaciones: '',
  empresaId: null,
  sucursalId: null,
  productoId: null,
  marcaId: null,
  modeloId: null,
  estadoId: null,
  condicionId: null
};

// Initialize with props.bien merged with defaultBien
const localBien = ref<Partial<BienDeUso>>({
  ...defaultBien,
  ...props.bien
});

// Agregar este watcher para actualizar localBien cuando cambian las props
watch(
  () => props.bien,
  (newBien) => {
    localBien.value = {
      ...defaultBien,
      ...newBien
    };
  },
  { deep: true }
);

// Options for selects
const sucursalesDisponibles = computed(() => 
  sucursales.value?.filter(s => s.empresaId === Number(localBien.value?.empresaId)) || []
);

const modelosDisponibles = computed(() => 
  modelos.value?.filter(sr => sr.parametroBaseId === Number(localBien.value?.marcaId)) || []
);

const isLoading = ref(false);

// Methods
const updateField = <T extends keyof BienDeUso>(field: T, value: BienDeUso[T]) => {
  localBien.value = {
    ...localBien.value,
    [field]: value
  };
};

const onEmpresaChange = (empresaId: number) => {
  localBien.value = {
    ...localBien.value,
    empresaId,
    sucursalId: null // Reset sucursal when empresa changes
  };
};


const onMarcaChange = (value: number | null) => {
  updateField('marcaId', value);
  updateField('modeloId', null); // Resetear el modelo cuando cambia la marca
};

const handleSubmit = async () => {
  if (form.value?.checkValidity()) {
    const setLoading = (loading: boolean) => {
      isLoading.value = loading;
    };
    
    // Agregar productoDescripcion antes del submit
    const productoSeleccionado = productos.value.find(p => Number(p.value) === Number(localBien.value.productoId));
    const bienConDescripcion = {
      ...localBien.value,
      productoDescripcion: productoSeleccionado?.label || '',
    };
    
    emit('submit', bienConDescripcion, setLoading);
  } else {
    form.value?.reportValidity();
  }
};

const mostrarModalParametro = ref(false);
const nuevoParametro = ref(Parametro.crear());

const abrirModalParametro = async (tipo: TipoParametro) => {
  nuevoParametro.value = Parametro.crear();
  nuevoParametro.value.tipo = tipo;

  if (tipo === TipoParametro.Modelo && localBien.value.marcaId) {
    nuevoParametro.value.parametroBaseId = localBien.value.marcaId;
  }
  
  mostrarModalParametro.value = true;
};

const onParametroGuardado = async () => {
  // Recargar los parámetros según el tipo
  switch (nuevoParametro.value.tipo) {    
    case TipoParametro.Marca:
      await loadMarcas();
      await loadModelos();
      break;
    case TipoParametro.Modelo:
      await loadModelos();
      break;
    case TipoParametro.Estado:
      await loadEstados();
      break;
    case TipoParametro.Condicion:
      await loadCondiciones();
      break;    
  }
};


const marcasOptions = computed(() => 
  marcas.value?.map(marca => ({
    value: marca.value,
    label: marca.label
  })) || []
);
</script>
