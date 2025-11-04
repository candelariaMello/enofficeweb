<!-- eslint-disable prettier/prettier -->
<script setup lang="ts">
import { ref, reactive } from 'vue';
import { IAnalisisArticuloRequest } from '@/api/type';
import { graphTypes } from '@/types/analisis';
import { analisisService } from '@/services/analisis.service';
import { dateChangeFormat, dateToFormat } from '@common/utils/formatters';
import { requiredValidator } from '@/utils/validators';
import StatisticsGrid from '@/components/StatisticsGrid.vue';

const formValid = ref(false);
const loading = ref(false);

const today = new Date();
const hasta = new Date();
hasta.setDate(today.getDate() + 45);
const defaultDesde = dateToFormat(today, 'YYYY-MM-DD');
const defaultHasta = dateToFormat(hasta, 'YYYY-MM-DD');
const statisticsGridRef = ref<InstanceType<typeof StatisticsGrid>>();

const requestModel = reactive<IAnalisisArticuloRequest>({
  FechaDesde: defaultDesde,
  FechaHasta: defaultHasta,
  mostrarGrafico: true,
  tipoGrafico: 'bar'
});

const loadData = async () => {
  loading.value = true;

  try {
    const model = JSON.parse(JSON.stringify(requestModel));    

    const { data } = await analisisService.getAnalisisArticulos(model);

    statisticsGridRef.value?.refreshGrid(data);

    loading.value = false;
  } catch (error) {
    console.error('Error cargando datos:', error);
  } finally {
    loading.value = false;
  }
};

const filtrar = () => {
  loadData();
  //TODO: Validar el formulario antes de cargar los datos
  // if (formValid.value === true) {
  //   loadData();
  // }
};

// Opciones para el select de tipo de gráfico
const tipoGraficoOptions = graphTypes.map(item => ({
  value: item.id,
  label: item.text
}));
</script>

<template>
  <section class="p-6">
    <form @submit.prevent="filtrar">
      <div class="grid grid-cols-1 gap-6">
        <!-- Filtros de Consulta -->
        <div class="bg-white rounded-lg shadow p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Filtros de Consulta</h3>
          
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

            <!-- Mostrar Gráfico -->
            <div class="flex items-center">
              <BaseCheckbox
                v-model="requestModel.mostrarGrafico"
                label="Mostrar gráfico"
              />
            </div>

            <!-- Tipo de Gráfico -->
            <div v-show="requestModel.mostrarGrafico">
              <BaseSelect
                label="Tipo Gráfico"
                v-model="requestModel.tipoGrafico"
                :options="tipoGraficoOptions"
                :required="true"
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

        <!-- Grilla de Estadísticas -->
        <div class="bg-white rounded-lg shadow p-6">
          <h3 class="text-lg font-medium text-gray-900 mb-4">Análisis de Artículos</h3>
          
          <StatisticsGrid
            ref="statisticsGridRef"
            storageKey="analisis-articulos"
            :graphType="requestModel.tipoGrafico"
            :showGraph="requestModel.mostrarGrafico"
            :fields="
              [
                {
                  dataField: 'Cantidad',
                  caption: 'Cantidad',
                  format: { type: 'fixedPoint', precision: 2 },
                  summaryType: 'sum',
                  area: 'data'
                },
                {
                  dataField: 'TotalCosto',
                  caption: 'Total Costo',
                  format: { type: 'fixedPoint', precision: 2 },
                  summaryType: 'sum'
                },
                {
                  dataField: 'TotalNeto',
                  caption: 'Total Neto',
                  format: { type: 'fixedPoint', precision: 2 },
                  summaryType: 'sum'
                },
                {
                  dataField: 'NetoUnitario',
                  caption: 'Neto Unitario',
                  format: { type: 'fixedPoint', precision: 2 },
                  summaryType: 'sum'
                },
                {
                  dataField: 'TotalUtilidad',
                  caption: 'Total Utilidad',
                  format: { type: 'fixedPoint', precision: 2 },
                  summaryType: 'sum'
                },
                {
                  dataField: 'Articulo',
                  allowFiltering: true,
                  headerFilter: {
                    search: {
                      enabled: true
                    }
                  }
                },
                {
                  dataField: 'Codigo',
                  allowFiltering: true,
                  headerFilter: {
                    search: {
                      enabled: true
                    }
                  }
                },
                {
                  dataField: 'Cliente',
                  allowFiltering: true,
                  headerFilter: {
                    search: {
                      enabled: true
                    }
                  }
                },
                {
                  dataField: 'CategCliente',
                  allowFiltering: true,
                  headerFilter: {
                    search: {
                      enabled: true
                    }
                  }
                },
                {
                  dataField: 'Vendedor',
                  allowFiltering: true,
                  headerFilter: {
                    search: {
                      enabled: true
                    }
                  }
                }
              ]
            "
          />
        </div>
      </div>
    </form>
  </section>
</template>

<style scoped>
/* Estilos específicos si los necesitas */
</style>
