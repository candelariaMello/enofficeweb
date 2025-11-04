<template>
  <Modal
    :modelValue="modelValue"
    @update:modelValue="$emit('update:modelValue', $event)"
    :title="parametro.id ? 'Editar Parámetro' : 'Nuevo Parámetro'"
    @confirm="parametroForm?.requestSubmit()"
    :loading="isLoading"
    :confirmText="isLoading ? 'Guardando...' : 'Guardar'"
  >            
    <form 
      ref="parametroForm"
      @submit.prevent="guardarParametro" 
      class="space-y-4"
    >
      <BaseSelect
        v-model="parametro.tipo"
        label="Tipo"
        :options="tipoOptions"
        required
      />
      
      <BaseInput
        v-model="parametro.descripcion"
        label="Descripción"
        required
      />

      <BaseSelect
        v-if="parametro.tipo == TipoParametro.SubRubro"
        v-model="parametro.parametroBaseId"
        label="Rubro"
        :options="rubrosOptions"
        required
      />

      <BaseSelect
        v-if="parametro.tipo == TipoParametro.Modelo"
        v-model="parametro.parametroBaseId"
        label="Marca"
        :options="marcasOptions"
        required
      />
    </form>
  </Modal>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import Modal from '@/components/Modal.vue';
import { Parametro, TipoParametro, tipoParametroOptions } from '@/types/parametros';
import { parametrosService } from '@/services/parametros.service';
import { notificationService } from '@/services/notification.service';

// Definir las props y almacenarlas en una variable
const props = defineProps<{
  modelValue: boolean;
  parametro: Parametro;
  rubrosOptions: { value: number; label: string; }[];
  marcasOptions: { value: number; label: string; }[];
}>();

const emit = defineEmits<{
  'update:modelValue': [value: boolean];
  'saved': [parametro?: Parametro];
}>();

const parametroForm = ref<HTMLFormElement | null>(null);
const isLoading = ref(false);
const tipoOptions = tipoParametroOptions;

const guardarParametro = async () => {
  try {    
    isLoading.value = true;
    if (props.parametro.id) {
      await parametrosService.update(props.parametro.id, props.parametro);
    } else {
      await parametrosService.create(props.parametro);
    }
    
    emit('saved');
    emit('update:modelValue', false);
    notificationService.success('Parámetro guardado exitosamente');
  } catch (error) {
    console.error('Error al guardar el parámetro:', error);
    notificationService.error('Error al guardar el parámetro');
  } finally {
    isLoading.value = false;
  }
};
</script>