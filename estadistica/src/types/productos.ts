export interface IProducto {
  id: number;
  descripcion: string;
  familiaId: number | null;
  familiaDescripcion: string;
  rubroId: number | null;
  rubroDescripcion: string;
  subRubroId: number | null;
  subRubroDescripcion: string;
  creadoPor?: string;
  fechaAlta: Date;
  fechaModificacion?: Date | null;
}

export class Producto implements IProducto {
  id: number;
  descripcion: string;
  familiaId: number | null;
  familiaDescripcion: string;
  rubroId: number | null;
  rubroDescripcion: string;
  subRubroId: number | null;
  subRubroDescripcion: string;
  creadoPor?: string;
  fechaAlta: Date;
  fechaModificacion?: Date | null;

  constructor(data?: Partial<IProducto>) {
    this.id = data?.id ?? 0;
    this.descripcion = data?.descripcion ?? '';
    this.familiaId = data?.familiaId ?? null;
    this.familiaDescripcion = data?.familiaDescripcion ?? '';
    this.rubroId = data?.rubroId ?? null;
    this.rubroDescripcion = data?.rubroDescripcion ?? '';
    this.subRubroId = data?.subRubroId ?? null;
    this.subRubroDescripcion = data?.subRubroDescripcion ?? '';
    this.creadoPor = data?.creadoPor ?? '';
    this.fechaAlta = data?.fechaAlta ?? new Date();
    this.fechaModificacion = data?.fechaModificacion ?? null;
  }

  static crear(): Producto {
    return new Producto();
  }

  static desde(data: Partial<IProducto>): Producto {
    return new Producto(data)
  }
}