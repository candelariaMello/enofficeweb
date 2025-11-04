
export interface IAnalisisArticuloRequest {
  FechaDesde: string;
  FechaHasta: string;
  mostrarGrafico: boolean;
  tipoGrafico: string;
}


export interface IAnalisisArticulo {
  Articulo: string;
  Rubro: string;
  Zona: string;
  Atributo1: string;
  Atributo2: string;
  Atributo3: string;
  Atributo4: string;
  Cliente: string;
  CategCliente: string;
  Vendedor: string;
  Sector: string;
  Local: string;
  TotalNeto: number;
  TotalFinal: number;
  TotalCosto: number;
  TotalUtilidad: number;
  Cantidad: number;
}



const graphTypes = [
  { id: 'bar', text: 'Barras' },
  {
    id: 'area',
    text: 'Areas'
  },
  { id: 'line', text: 'Lineas' },
  { id: 'pie', text: 'Torta' }
];

export { graphTypes };

