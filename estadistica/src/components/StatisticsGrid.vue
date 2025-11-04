<!-- eslint-disable prettier/prettier -->
<script setup lang="ts">
import { ref, toRaw, defineProps, onBeforeMount, defineExpose } from 'vue';

import DxSearch from 'devextreme-vue/pivot-grid';

import {
  DxPivotGrid,
  DxFieldChooser,
  DxExport,
  DxFieldPanel,
  DxHeaderFilter,
  DxStateStoring
} from 'devextreme-vue/pivot-grid';
import {
  DxChart,
  DxAdaptiveLayout,
  DxCommonSeriesSettings,
  DxSize,
  DxTooltip,
  DxArgumentAxis,
  DxScrollBar,
  DxZoomAndPan
} from 'devextreme-vue/chart';
import PivotGridDataSource from 'devextreme/ui/pivot_grid/data_source';
import { exportPivotGrid } from 'devextreme/excel_exporter';
import { Workbook } from 'exceljs';
import saveAs from 'file-saver';
import { locale as dxLocale, loadMessages } from 'devextreme/localization';
import * as esMessages from 'devextreme/localization/messages/es.json';
import DxPieChart, {
  DxSize as pDxSize,
  DxSeries,
  DxLabel,
  DxConnector,
  DxExport as pDxExport
} from 'devextreme-vue/pie-chart';

const props = defineProps<{
  storageKey?: string;
  graphType?: string;
  showGraph: boolean;
  fields: any[];
}>();

onBeforeMount(() => {
  dxLocale('es');
  loadMessages(esMessages);
});

const dataSource = ref(getDataSource([]));
const pieDs = ref<any[]>([]);
const initialRange = [300, 500];
const customizeTooltip = ({ seriesName, originalValue }: { seriesName: string; originalValue: number }) => ({
  html: `<div><strong>${seriesName}</strong> | Total<div class='currency'>${originalValue.toLocaleString('es-AR')}</div></div>`
});

const pivotGridRef = ref<DxPivotGrid>();
const chartRef = ref<DxChart>();

function getDataSource(data: any[]) {
  return new PivotGridDataSource({
    fields: props.fields,
    store: data
  });
}

const refreshGrid = (data) => {
  dataSource.value = getDataSource(data);
  refreshChart();
};

function refreshGenericChart() {
  const pivotGrid = pivotGridRef.value?.instance;
  pivotGrid?.bindChart(chartRef.value?.instance, {
    dataFieldsDisplayMode: 'splitPanes',
    alternateDataFields: false
  });
}

function refreshChart() {
  if (!props.showGraph) return;
  if (props.graphType == 'pie') {
    refreshPieChart();
  } else {
    refreshGenericChart();
  }
}

function refreshPieChart() {
  const pivotGrid = pivotGridRef.value?.instance;
  const pivotData = pivotGrid.getDataSource().getData();

  const areaFields = pivotGrid
    .getDataSource()
    .getAreaFields('data', true)
    .filter((c) => c.dataType == 'number');

  const pieCharts = [];
  for (let i = 0; i < areaFields.length; i++) {
    const areaField = areaFields[i];

    const pivotRows = toRaw(pivotData.rows);
    const pivotColumns = toRaw(pivotData.columns);
    const values = toRaw(pivotData.values);

    const hasRows = pivotRows.length > 0;
    const pieSeries = hasRows ? pivotRows : pivotColumns;

    if (pieSeries.length > 0) {
      const dataSource = pieSeries.map((row: any) => ({
        categoria: row.text,
        valor: Math.round(values[hasRows ? row.index : 0][hasRows ? 0 : row.index][areaField.areaIndex])
      }));

      pieCharts.push({
        title: areaField.caption,
        dataSource
      });
    }
  }

  pieDs.value = pieCharts;
}

function pointClickHandler(e: any) {
  toggleVisibility(e.target);
}
function legendClickHandler(e: any) {
  const arg = e.target;
  const item = e.component.getAllSeries()[0].getPointsByArg(arg)[0];

  toggleVisibility(item);
}
function toggleVisibility(item) {
  item.isVisible() ? item.hide() : item.show();
}

defineExpose({
  refreshGrid
});

function onExporting(e) {
  const workbook = new Workbook();
  const worksheet = workbook.addWorksheet('Export');

  exportPivotGrid({
    component: e.component,
    worksheet
  }).then(() => {
    workbook.xlsx.writeBuffer().then((buffer) => {
      saveAs(new Blob([buffer], { type: 'application/octet-stream' }), 'Export.xlsx');
    });
  });
}

function onContextMenuPreparing(e) {
  const dataSource = e.component.getDataSource();
  const sourceField = e.field;

  if (sourceField) {
    if (sourceField.dataType === 'number') {
      const setSummaryType = function (args) {
        dataSource.field(sourceField.index, {
          summaryType: args.itemData.value
        });

        dataSource.load();
      };
      const menuItems: Record<string, any>[] = [];

      e.items.push({ text: 'Tipo de sumatoria', items: menuItems });

      [
        { text: 'Suma', value: 'sum' },
        { text: 'Prom.', value: 'avg' },
        { text: 'Min', value: 'min' },
        { text: 'Máx', value: 'max' },
        { text: 'Contar', value: 'count' }
      ].forEach((summaryType) => {
        menuItems.push({
          text: summaryType.text,
          value: summaryType.value,
          onItemClick: setSummaryType,
          selected: e.field.summaryType === summaryType.value
        });
      });
    }
  }
}
</script>

<template>
  <DxChart ref="chartRef" v-show="showGraph && props.graphType != 'pie'">
    <DxTooltip :enabled="true" :customize-tooltip="customizeTooltip" />
    <DxAdaptiveLayout :width="450" />
    <DxSize :height="200" />
    <DxCommonSeriesSettings :type="graphType" />
    <DxArgumentAxis :visual-range="initialRange" />
    <DxScrollBar :visible="true" />
    <DxZoomAndPan argument-axis="both" />
  </DxChart>
  <DxPieChart
    v-for="(options, index) in pieDs"
    :key="index"
    v-show="showGraph"
    :title="options.title"
    :data-source="options.dataSource"
    @point-click="pointClickHandler($event)"
    @legend-click="legendClickHandler($event)"
  >
    <DxSeries argument-field="categoria" value-field="valor">
      <DxLabel :visible="true">
        <DxConnector :visible="true" :width="1" />
      </DxLabel>
    </DxSeries>
    <DxAdaptiveLayout :width="450" />
    <pDxSize :height="300" />
    <pDxExport :enabled="true" />
  </DxPieChart>
  <DxPivotGrid
    id="pivotgrid"
    ref="pivotGridRef"
    :allow-filtering="true"
    :allow-sorting="true"
    :allow-sorting-by-summary="true"
    :show-borders="true"
    :data-source="dataSource"
    @exporting="onExporting"
    @context-menu-preparing="onContextMenuPreparing"
    @content-ready="refreshChart"
    @option-changed="refreshChart"
  >
    <DxHeaderFilter :width="300" :height="400">
      <DxSearch :enabled="true" />
    </DxHeaderFilter>
    <DxFieldChooser :enabled="true" :height="600" :allow-search="true" apply-changes-mode="onDemand" />
    <DxFieldPanel :visible="true" />
    <DxExport :enabled="true" />
    <DxStateStoring :enabled="true" type="localStorage" :storage-key="props.storageKey" />
  </DxPivotGrid>
</template>
