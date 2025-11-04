export enum TipoReporte {
  BienesPorTipoProducto = 1,
  BienesPorSucursal = 2,
  BienesNoEncontradosPorTipo = 3,
  BienesNoEncontradosPorSucursal = 4,
  BienesATransferirPorTipo = 5,
  BienesADarAlta = 6
}

export const tiposReporteOptions = [
  { value: TipoReporte.BienesPorTipoProducto, label: 'Bienes de uso por tipo de producto' },
  { value: TipoReporte.BienesPorSucursal, label: 'Bienes de uso por sucursal' },
  { value: TipoReporte.BienesNoEncontradosPorTipo, label: 'Bienes de uso no encontrados por tipo de producto' },
  { value: TipoReporte.BienesNoEncontradosPorSucursal, label: 'Bienes de uso no encontrados por sucursal' },
  { value: TipoReporte.BienesATransferirPorTipo, label: 'Bienes de uso por tipo de producto a transferir' },
  { value: TipoReporte.BienesADarAlta, label: 'Bienes de uso a dar de alta' }
];