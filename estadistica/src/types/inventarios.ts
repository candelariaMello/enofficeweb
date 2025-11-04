export enum EstadoInventario {
  EnCurso = 1,
  Finalizado = 2
}

export interface IInventario {
    id: number;
    fecha: Date;
    estado: EstadoInventario;
    empresaNombre?: string;    
    empresaId: number | null;
    sucursalNombre?: string;
    sucursalId: number | null;
    detalles: IInventarioDetalle[];
    fechaAlta: Date;
    creadoPor?: string;
    fechaModificacion?: Date | null;
}

export interface IInventarioDetalle {
    id: number;
    inventarioId: number;
    bienDeUsoId: number;
    productoDescripcion: string;
    estadoId: number;
    estadoDescripcion: string;
    marcaId: number;
    marcaDescripcion: string;
    modeloId: number;
    modeloDescripcion: string;
    numeroSerie: string;
    etiqueta: string;
    observaciones?: string;
    inventariado: boolean;
}

export interface CreateInventarioCommand {
    id?: number;
    fecha: Date;
    sucursalId: number;
    estado: EstadoInventario;
    detalles: CreateInventarioDetalleCommand[];
}

export interface CreateInventarioDetalleCommand {
    bienDeUsoId: number;
    estadoId: number;
    observaciones?: string;
    inventariado: boolean;
}

export class Inventario implements IInventario {
    id: number;
    fecha: Date;
    estado: EstadoInventario;
    sucursalId: number | null;
    empresaId: number | null; 
    empresaNombre?: string;
    sucursalNombre?: string;
    detalles: InventarioDetalle[];    
    creadoPor?: string;
    fechaAlta: Date;  
    fechaModificacion?: Date | null;

    constructor(data?: Partial<IInventario>) {
        this.id = data?.id ?? 0;
        this.fecha = data?.fecha ?? new Date();
        this.estado = data?.estado ?? EstadoInventario.EnCurso;
        this.empresaId = data?.empresaId ?? null; 
        this.sucursalId = data?.sucursalId ?? null; 
        this.empresaNombre = data?.empresaNombre;
        this.sucursalNombre = data?.sucursalNombre;
        this.fechaAlta = data?.fechaAlta ?? new Date();
        this.creadoPor = data?.creadoPor;        
        this.detalles = data?.detalles?.map(d => InventarioDetalle.desde(d)) ?? [];        
    }

    static crear(): Inventario {
        return new Inventario();
    }

    static desde(data: Partial<IInventario>): Inventario {        
        return new Inventario(data);    
    }

    toCreateCommand(): CreateInventarioCommand {
        return {
            id: this.id,
            fecha: this.fecha,
            estado: this.estado,
            sucursalId: this.sucursalId ?? 0,
            detalles: this.detalles.map(d => d.toCreateCommand())
        };
    }
}

export class InventarioDetalle implements IInventarioDetalle {
    id: number;
    inventarioId: number;
    bienDeUsoId: number;
    productoDescripcion: string;  
    estadoId: number;
    estadoDescripcion: string;    
    marcaId: number;
    marcaDescripcion: string;    
    modeloId: number;
    modeloDescripcion: string;    
    numeroSerie: string;
    etiqueta: string;
    observaciones?: string;
    inventariado: boolean;

    constructor(data?: Partial<IInventarioDetalle>) {
        this.id = data?.id ?? 0;
        this.inventarioId = data?.inventarioId ?? 0;
        this.bienDeUsoId = data?.bienDeUsoId ?? 0;
        this.productoDescripcion = data?.productoDescripcion ?? '';
        this.estadoId = data?.estadoId ?? 0;
        this.estadoDescripcion = data?.estadoDescripcion ?? '';
        this.marcaId = data?.marcaId ?? 0;
        this.marcaDescripcion = data?.marcaDescripcion ?? '';
        this.modeloId = data?.modeloId ?? 0;
        this.modeloDescripcion = data?.modeloDescripcion ?? '';
        this.numeroSerie = data?.numeroSerie ?? '';
        this.etiqueta = data?.etiqueta ?? '';
        this.observaciones = data?.observaciones;
        this.inventariado = data?.inventariado ?? false;
    }

    static crear(): InventarioDetalle {
        return new InventarioDetalle();
    }

    static desde(data: Partial<IInventarioDetalle>): InventarioDetalle {
        return new InventarioDetalle(data);
    }

    toCreateCommand(): CreateInventarioDetalleCommand {
        return {
            bienDeUsoId: this.bienDeUsoId,
            estadoId: this.estadoId,
            observaciones: this.observaciones,
            inventariado: this.inventariado
        };
    }
}

export interface InventarioFiltros {
  empresaId: number | null;
  sucursalId: number | null;
  fechaDesde: Date | null;
  fechaHasta: Date | null;
}

export const getEstadoLabel = (tipo: EstadoInventario): string => {
  const labels: Record<EstadoInventario, string> = {
    [EstadoInventario.EnCurso]: 'En curso',
    [EstadoInventario.Finalizado]: 'Finalizado',
  };

  return labels[tipo] || 'Desconocido';
};