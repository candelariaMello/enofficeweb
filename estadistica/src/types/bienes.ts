export interface IBienDeUso {
  id?: number;  
  numeroSerie: string;
  numeroOtros: string;
  etiqueta: string;
  ubicacion: string;
  observaciones: string;
  empresaId: number | null;
  sucursalId: number | null;
  sucursalNombre?: string;
  marcaId: number | null;
  marcaDescripcion?: string;
  modeloId: number | null;
  modeloDescripcion?: string;
  estadoId: number | null;
  estadoDescripcion?: string;
  condicionId: number | null;  
  productoId: number | null;
  productoDescripcion?: string;
  creadoPor?: string;
  fechaAlta: Date;
  modificadoPor?: string;
  fechaModificacion?: Date | null;
}

export class BienDeUso implements IBienDeUso {
  id?: number;  
  numeroSerie: string;
  numeroOtros: string;
  etiqueta: string;
  ubicacion: string;
  observaciones: string;
  empresaId: number | null;
  sucursalId: number | null;
  sucursalNombre?: string;
  marcaId: number | null;
  marcaDescripcion?: string;
  modeloId: number | null;
  modeloDescripcion?: string;
  estadoId: number | null;
  estadoDescripcion?: string;
  condicionId: number | null;  
  productoId: number | null;
  productoDescripcion?: string;
  creadoPor?: string;
  fechaAlta: Date;
  modificadoPor?: string;
  fechaModificacion?: Date | null;

  constructor(data?: Partial<IBienDeUso>) {
    this.id = data?.id;    
    this.numeroSerie = data?.numeroSerie ?? '';
    this.numeroOtros = data?.numeroOtros ?? '';
    this.etiqueta = data?.etiqueta ?? '';
    this.ubicacion = data?.ubicacion ?? '';
    this.observaciones = data?.observaciones ?? '';
    this.empresaId = data?.empresaId ?? null;
    this.sucursalId = data?.sucursalId ?? null;
    this.sucursalNombre = data?.sucursalNombre ?? '';
    this.marcaId = data?.marcaId ?? null;
    this.marcaDescripcion = data?.marcaDescripcion;
    this.modeloId = data?.modeloId ?? null;
    this.modeloDescripcion = data?.modeloDescripcion;
    this.estadoId = data?.estadoId ?? null;
    this.estadoDescripcion = data?.estadoDescripcion ?? '';
    this.condicionId = data?.condicionId ?? null;    
    this.productoId = data?.productoId ?? null;
    this.productoDescripcion = data?.productoDescripcion;
    this.creadoPor = data?.creadoPor;
    this.fechaAlta = data?.fechaAlta ? new Date(data.fechaAlta) : new Date();
    this.modificadoPor = data?.modificadoPor;
    this.fechaModificacion = data?.fechaModificacion ? new Date(data.fechaModificacion) : null;
  }

  static crear(): BienDeUso {
    return new BienDeUso();
  }

  static desde(data: Partial<IBienDeUso>): BienDeUso {
    return new BienDeUso(data);
  }
}

export interface FiltrosBienes {
  busqueda: string;
  empresaId: number | null;
  sucursalId: number | null;  
  marcaId: number | null;
  modeloId: number | null;
  estadoId: number | null;
  condicionId: number | null;
  familiaId: number | null;
  rubroId: number | null;
  subRubroId: number | null;
  productoId: number | null;
  numeroSerie: string | null;
  etiqueta: string | null;
}

export interface BienDeUsoEstadoHistorial {
  id: number;
  bienDeUsoId: number;
  estadoId: number;
  estadoNombre: string;
  numeroSerie: string;
  etiqueta: string;
  observaciones: string;
  fechaAlta: Date;
}

export enum EstadoBienDeUso {
    SinConformar = 'SIN CONFORMAR',
    Conformado = 'CONFORMADO',
    Alta = 'A DAR DE ALTA',
    ATransferir = 'A TRANSFERIR',
}

export enum CondicionBienDeUso {
    Activo = 'ACTIVO',
    Inactivo = 'INACTIVO',
    Scrap = 'SCRAP',
}