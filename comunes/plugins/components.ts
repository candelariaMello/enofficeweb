import type { App } from 'vue'

// Importar todos los componentes base
import BaseButton from '../components/base/BaseButton.vue'
import BaseCheckbox from '../components/base/BaseCheckbox.vue'
import BaseChip from '../components/base/BaseChip.vue'
import BaseInput from '../components/base/BaseInput.vue'
import BaseModal from '../components/base/BaseModal.vue'
import BaseSelect from '../components/base/BaseSelect.vue'
import BaseTable from '../components/base/BaseTable.vue'
import BaseTextarea from '../components/base/BaseTextarea.vue'

// Importar otros componentes comunes
import Modal from '../components/Modal.vue'

export default function registerComponents(app: App) {
  // Registrar componentes base globalmente
  app.component('BaseButton', BaseButton)
  app.component('BaseCheckbox', BaseCheckbox)
  app.component('BaseChip', BaseChip)
  app.component('BaseInput', BaseInput)
  app.component('BaseModal', BaseModal)
  app.component('BaseSelect', BaseSelect)
  app.component('BaseTable', BaseTable)
  app.component('BaseTextarea', BaseTextarea)
  
  // Registrar otros componentes comunes
  app.component('Modal', Modal)
}
