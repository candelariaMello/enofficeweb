
export interface ICashflow {
  Id: number;
  Concepto: string;
  SaldoIni: number;
  Orden: number;
  Tipo: string;
  Idregistro: number;
  Idsistema: number;
  ManualAuto: string;
  Total: number;
}

export interface ICashflowRequest {
  FrecuenciaDias: number;
  FechaDesde: string;
  FechaHasta: string;
  AcumulaSaldos: boolean;
}

export interface ICashflowDetailRequest {
  IdRegistro: number;
  IdSistema: number;
  Tipo: string;
  Columna: string;
  FechaDesde: string;
  FechaHasta: string;
  EsSaldoIni: boolean;
}

export interface ICashflowDetail {
  Fecha: string;
  Monto: number;
  Id: number;
  Idregistro: number;
  Nota: string;
  Marca: string;
}

export interface ICashflowTableHeader {
  minWidth: string;
  label: string;
  align: string;
  key: string;
  fixed: boolean;
  sortable: boolean;
  desde: string;
  hasta: string;
}