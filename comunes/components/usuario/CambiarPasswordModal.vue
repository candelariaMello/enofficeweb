<template>
  <Modal
    v-model="show"
    title="Cambiar Contraseña"
    @confirm="passwordForm?.requestSubmit()"
  >
    <form 
      ref="passwordForm"
      @submit.prevent="handleSubmit" 
      class="space-y-4"
    >
      <BaseInput
        v-model="formData.currentPassword"
        type="password"
        label="Contraseña Actual"
        required
      />
      
      <BaseInput
        v-model="formData.newPassword"
        type="password"
        label="Nueva Contraseña"
        required
      />
      
      <BaseInput
        v-model="formData.confirmPassword"
        type="password"
        label="Confirmar Nueva Contraseña"
        required
      />
    </form>
  </Modal>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import Modal from '../Modal.vue'
import { notificationService } from '../../services/notification.service'
import { usuariosService } from '../../services/usuarios.service'

const passwordForm = ref<HTMLFormElement | null>(null);

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
}>()

const show = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
})

const formData = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

const handleSubmit = async () => {
  if (formData.value.newPassword !== formData.value.confirmPassword) {
    notificationService.error('Las contraseñas no coinciden')
    return
  }

  try {
    await usuariosService.changePassword({
      currentPassword: formData.value.currentPassword,
      newPassword: formData.value.newPassword
    })
    
    notificationService.success('Contraseña actualizada exitosamente')
    show.value = false
    formData.value = {
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    }
  } catch {
    // El error ya está manejado por el interceptor de axios
  }
}
</script>