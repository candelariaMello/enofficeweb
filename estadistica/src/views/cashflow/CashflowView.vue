<!-- eslint-disable prettier/prettier -->
<script setup lang="ts">
import { ref, reactive, nextTick } from 'vue';
import type { ICashflow, ICashflowRequest, ICashflowTableHeader } from '@/types/cashflow';
import { cashflowService } from '@/services/cashflow.service';
import { dateChangeFormat, dateToFormat, formatNumber } from '@common/utils/formatters';
import { requiredValidator } from '@/utils/validators';
import DetalleCashflowForm from '@/components/cashflow/DetalleCashflowForm.vue';
import cashflowUtils from './cashflowUtils';

const frecuencias = [
  {
    value: 0,
    label: 'Día'
  },
  { value: 1, label: 'Semana' },
  { value: 2, label: 'Mes' }
];

const filtroForm = ref<HTMLFormElement | null>(null);
const loading = ref(false);
const showDialog = ref(false);
const cashflowData = ref<ICashflow[]>([]);
const cashflowHeaders = ref<any[]>([]);
const grillaDetalle = ref(null);

const today = new Date();
const hasta = new Date();
hasta.setDate(today.getDate() + 45);
const defaultDesde = dateToFormat(today, 'YYYY-MM-DD');
const defaultHasta = dateToFormat(hasta, 'YYYY-MM-DD');

const requestModel = reactive<ICashflowRequest>({
  FechaDesde: defaultDesde,
  FechaHasta: defaultHasta,
  FrecuenciaDias: 1,
  AcumulaSaldos: false
});

const loadData = async () => {
  cashflowData.value = [];
  loading.value = true;

  const model = JSON.parse(JSON.stringify(requestModel));  

  const data  = await cashflowService.getCashflow(model);
  cashflowHeaders.value = [];
  cashflowHeaders.value.push({
    minWidth: '250',
    label: 'Conceptos',
    align: 'start',
    key: 'Concepto',
    fixed: true,
    sortable: false,
    desde: '',
    hasta: ''
  } as ICashflowTableHeader);

  cashflowHeaders.value.push({
    label: 'Saldo Ini.',
    align: 'end',
    key: 'SaldoIni',
    sortable: false,
    desde: model.FechaDesde,
    hasta: model.FechaHasta
  } as ICashflowTableHeader);

  if (data.length > 0) {
    const properties = Object.getOwnPropertyNames(data[0]);

    for (let i = 0; i < properties.length; i++) {
      const propertyName = properties[i];
      if (propertyName.length == 9 && propertyName.startsWith('M')) {
        const fechaDesde =
          properties[i - 1] == 'SaldoIni'
            ? model.FechaDesde
            : dateToFormat(cashflowUtils.obtFechaColumna(properties[i - 1].substring(1), true), 'YYYY-MM-DD');

        cashflowHeaders.value.push({
          label: cashflowUtils.obtTituloFechaColumna(propertyName.substring(1)),
          align: 'end',
          key: propertyName,
          sortable: false,
          desde: fechaDesde,
          hasta: dateToFormat(cashflowUtils.obtFechaColumna(propertyName.substring(1), false), 'YYYY-MM-DD')
        } as ICashflowTableHeader);
      }
    }
    cashflowHeaders.value.push({
      label: 'Total',
      align: 'end',
      key: 'Total',
      sortable: false,
      desde: '',
      hasta: ''
    } as ICashflowTableHeader);
  }

  cashflowData.value = data;
  loading.value = false;
};

const filtrar = () => {
    //filtroForm.requestSubmit();
  
    loadData();
};

const getCellStyle = (header: { key: string }, value: number) => {
  let classes = '';

  //negative number
  if (typeof value === 'number' && value < 0) classes += 'negative-cell';

  if (header.key == 'Concepto') classes += 'concepto-cell';

  return classes;
};

const mostrarDetalle = (item, columna: string, desde: string, hasta: string) => {
  const consulta = JSON.parse(JSON.stringify(item));

  if (
    columna == 'Concepto' ||
    columna == 'Total' ||
    desde == '' ||
    consulta.Concepto.includes('~') ||
    requestModel.AcumulaSaldos
  )
    return;

  const esSaldoIni = columna == 'SaldoIni';

  const consultaCashflow = {
    IdRegistro: consulta.Idregistro,
    IdSistema: consulta.Idsistema,
    Columna: esSaldoIni ? 'S' : 'F',
    FechaDesde: desde,
    FechaHasta: hasta,
    EsSaldoIni: esSaldoIni
  };

  showDialog.value = true;
  
  nextTick(() => {
    if (grillaDetalle.value && grillaDetalle.value.loadDetails) {
      grillaDetalle.value.loadDetails(consultaCashflow, consulta.Concepto);
    } else {
      console.error('grillaDetalle.value o loadDetails no está disponible');
    }
  });
};
</script>

<template>
  <section class="p-6">
    <form 
      ref="filtroForm"
      @submit.prevent="filtrar"       
    >
      <div class="grid grid-cols-1 gap-2">
        <!-- Filtros de Consulta -->
        <div class="bg-white rounded-lg shadow p-2">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-end">            
            <!-- Desde -->
            <div>
              <BaseInput
                label="Desde"
                v-model="requestModel.FechaDesde"
                type="date"                
                :required="true"
                placeholder="Seleccionar fecha"
              />
            </div>

            <!-- Hasta -->
            <div>
              <BaseInput
                label="Hasta"
                v-model="requestModel.FechaHasta"
                type="date"                
                :required="true"
                placeholder="Seleccionar fecha"
              />
            </div>

            <!-- Frecuencia -->
            <div>
              <BaseSelect
                label="Frecuencia"
                v-model="requestModel.FrecuenciaDias"
                :options="frecuencias"                
                :required="true"
              />
            </div>

            <!-- Checkbox -->
            <div class="flex items-center">
              <BaseCheckbox
                v-model="requestModel.AcumulaSaldos"
                label="Acumula saldos en fila"
              />
            </div>

            <!-- Botón -->
            <div>
              <BaseButton
                type="submit"
                variant="primary"
                :loading="loading"
                icon="fas fa-search"
                class="w-full"
                @click="filtrar"
              >
                Consultar
              </BaseButton>
            </div>
          </div>
        </div>

        <!-- Tabla de datos -->
        <div class="bg-white rounded-lg shadow p-6">
          <div class="overflow-x-auto">
            <BaseTable
              :columns="cashflowHeaders"
              :items="cashflowData"
              :loading="loading"                            
            >
              <template #cell="{ item, header }">
                <div
                  :class=" [
                    getCellStyle(header, item[header.key]),
                    header.align === 'end' ? 'text-right' : header.align === 'start' ? 'text-left' : '',
                    'px-1 py-2 cursor-pointer hover:bg-gray-50',
                    item.Concepto.includes('~') ? 'font-bold concepto-cell' : ''
                  ]"
                  @click="mostrarDetalle(item, header.key, header.desde, header.hasta)"
                >
                  {{ formatNumber(item[header.key]) }}
                </div>
              </template>
            </BaseTable>
          </div>
        </div>
      </div>
    </form>

    <!-- Modal de detalle -->
    <BaseModal
      v-model="showDialog"      
      size="xl"
      :persistent="true"
      :showConfirm="false"
      cancelText="Cerrar"
    >
      <DetalleCashflowForm         
        ref="grillaDetalle" 
      />
    </BaseModal>
  </section>
</template>

<style scoped>
.negative-cell {
  background-color: #a02222 !important; /* Equivalente a bg-red-900 */
  color: white !important;
}

.concepto-cell {
  background-color: #48505e; /* Equivalente a bg-gray-700 */
  color: white !important;
  position: sticky !important;
  left: 0 !important;
  z-index: 10 !important;
}

/* Estilos para la tabla */
:deep(.base-table) {
  font-size: 0.78rem;
}

:deep(.base-table thead th) {
  background-color: var(--color-primary);
  color: white;
}

:deep(.base-table tbody tr:hover) {
  background-color: rgba(0, 0, 0, 0.05);
}
</style>
