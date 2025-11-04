<template>
  <Modal
    :modelValue="modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    :title="producto?.id ? 'Editar Producto' : 'Nuevo Producto'"
    @confirm="productoForm?.requestSubmit()"
    :loading="isLoading"
    :confirmText="isLoading ? 'Guardando...' : 'Guardar'"
  >            
    <form 
      ref="productoForm"
      @submit.prevent="guardarProducto" 
      class="space-y-4"
    >
      
      <BaseInput
        v-model="producto.descripcion"
        label="Descripción"
        required
      />

      <div class="flex gap-2 items-end">
          <BaseSelect
            :modelValue="producto.familiaId"
            @update:modelValue="(value: number | null) => updateField('familiaId', value)"
            :options="familias"
            label="Familia"
            placeholder="Seleccionar familia"
            required
            :loading="loadingFamilias"
            class="flex-1"
          />
          <BaseButton
            variant="secondary"
            icon="fas fa-plus"
            @click="abrirModalParametro(TipoParametro.Familia)"            
            class="mb-1 flex items-center justify-center"
            title="Agregar nueva familia"
          />
        </div>

      <div class="flex gap-2 items-end">
          <BaseSelect
            :modelValue="producto.rubroId"
            @update:modelValue="onRubroChange"
            :options="rubros"
            label="Rubro"
            placeholder="Seleccionar rubro"
            required
            :loading="loadingRubros"
            class="flex-1"
          />
          <BaseButton
            variant="secondary"
            icon="fas fa-plus"
            @click="abrirModalParametro(TipoParametro.Rubro)"
            class="mb-1"
            title="Agregar nuevo rubro"
          />
        </div>
        
        <div class="flex gap-2 items-end">
          <BaseSelect
            :modelValue="producto.subRubroId"
            @update:modelValue="(value: number | null) => updateField('subRubroId', value)"
            :options="subRubrosDisponibles"
            label="Sub-rubro"
            placeholder="Seleccionar sub-rubro"
            required
            :disabled="!producto.rubroId"
            :loading="loadingSubRubros"
            class="flex-1"
          />
          <BaseButton
              variant="secondary"
              icon="fas fa-plus"
              @click="abrirModalParametro(TipoParametro.SubRubro)"
              class="mb-1"
              title="Agregar nuevo sub-rubro"
            />
        </div>  
    </form>
  </Modal>


  <!-- Agregar el modal de parámetros -->
  <ParametroForm
    v-if="mostrarModalParametro"
    v-model="mostrarModalParametro"
    :parametro="nuevoParametro"
    :rubros-options="rubrosOptions"    
    :marcas-options="[]"
    @saved="onParametroGuardado"
  />
</template>

<script setup lang="ts">
import { ref,computed } from 'vue';
import Modal from '@/components/Modal.vue';
import { Producto } from '@/types/productos';
import { productosService } from '@/services/productos.service';
import { notificationService } from '@/services/notification.service';
import { useParametros } from '@/composables/useParametros';
import { Parametro, TipoParametro } from '@/types/parametros';
import ParametroForm from '@/components/parametros/ParametroForm.vue';

// Definir las props y almacenarlas en una variable
const props = defineProps<{
  modelValue: boolean;
  producto: Producto;  
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'saved': [producto?: Producto];
}>();

const updateField = <T extends keyof Producto>(field: T, value: Producto[T]) => {
  props.producto[field] = value;
};

const productoForm = ref<HTMLFormElement | null>(null);
const isLoading = ref(false);

const { parametros: familias, isLoading: loadingFamilias, loadParametros: loadFamilias } = useParametros(TipoParametro.Familia);
const { parametros: rubros, isLoading: loadingRubros, loadParametros: loadRubros } = useParametros(TipoParametro.Rubro);
const { parametros: subRubros, isLoading: loadingSubRubros, loadParametros: loadSubRubros } = useParametros(TipoParametro.SubRubro);

const guardarProducto = async () => {
  try {    
    isLoading.value = true;
    if (props.producto.id) {
      await productosService.update(props.producto.id, props.producto);
    } else {
      await productosService.create(props.producto);
    }
    
    emit('saved');
    emit('update:modelValue', false);
    notificationService.success('Producto guardado exitosamente');
  } catch (error) {
    console.error('Error al guardar el Producto:', error);    
  } finally {
    isLoading.value = false;
  }
};

const subRubrosDisponibles = computed(() => 
  subRubros.value?.filter(sr => sr.parametroBaseId === Number(props.producto?.rubroId)) || []
);

const onRubroChange = (rubroId: number) => {
  props.producto.rubroId = rubroId;
  props.producto.subRubroId = null;
};

const mostrarModalParametro = ref(false);
const nuevoParametro = ref(Parametro.crear());

const abrirModalParametro = async (tipo: TipoParametro) => {
  nuevoParametro.value = Parametro.crear();
  nuevoParametro.value.tipo = tipo;
  
  // Si es un sub-rubro y hay un rubro seleccionado, preseleccionarlo
  if (tipo === TipoParametro.SubRubro && props.producto.rubroId) {
    nuevoParametro.value.parametroBaseId = props.producto.rubroId;
  }
  
  mostrarModalParametro.value = true;
};

const onParametroGuardado = async () => {
  // Recargar los parámetros según el tipo
  switch (nuevoParametro.value.tipo) {
    case TipoParametro.Familia:
      await loadFamilias();
      break;
    case TipoParametro.Rubro:
      await loadRubros();
      await loadSubRubros(); // Recargar sub-rubros cuando se agrega un rubro
      break;
    case TipoParametro.SubRubro:
      await loadSubRubros();
      break;
  }
};

const rubrosOptions = computed(() => 
  rubros.value?.map(rubro => ({
    value: rubro.value,
    label: rubro.label
  })) || []
);
</script>