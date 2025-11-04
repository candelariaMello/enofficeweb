export enum TipoParametro {
  Marca = 1,
  Modelo = 2,
  Familia = 3,
  Rubro = 4,
  SubRubro = 5,
  Estado = 6,
  Condicion = 7
}

export interface IParametro {
  id: number;
  descripcion: string;
  parametro1: string;
  tipo: TipoParametro;
  parametroBaseId?: number | null;
  creadoPor?: string;
  fechaAlta: Date;
  fechaModificacion?: Date | null;
}

export class Parametro implements IParametro {
  id: number;
  descripcion: string;
  parametro1: string;
  tipo: TipoParametro;
  parametroBaseId?: number | null;
  creadoPor?: string;
  fechaAlta: Date;
  fechaModificacion?: Date | null;

  constructor(data?: Partial<IParametro>) {
    this.id = data?.id ?? 0;
    this.descripcion = data?.descripcion ?? '';
    this.parametro1 = data?.parametro1 ?? '';
    this.tipo = data?.tipo ?? TipoParametro.Marca;
    this.parametroBaseId = data?.parametroBaseId ?? null;
    this.creadoPor = data?.creadoPor ?? '';
    this.fechaAlta = data?.fechaAlta ?? new Date();
    this.fechaModificacion = data?.fechaModificacion ?? null;
  }

  static crear(): Parametro {
    return new Parametro();
  }

  static desde(data: Partial<IParametro>): Parametro {
    // Aseguramos que todos los campos necesarios estén presentes
    const parametro = new Parametro({
      id: data.id,
      descripcion: data.descripcion || '',
      parametro1: data.parametro1 || '',
      tipo: data.tipo !== undefined ? data.tipo : TipoParametro.Marca,
      parametroBaseId: data.parametroBaseId,
      creadoPor: data.creadoPor,
      fechaAlta: data.fechaAlta || new Date(),
      fechaModificacion: data.fechaModificacion || null
    });
    return parametro;
  }
}

// Helper para generar las opciones del select con los valores numéricos correctos
export const tipoParametroOptions = Object.entries(TipoParametro)
  .filter(([key]) => isNaN(Number(key))) // Filtramos solo las keys string
  .map(([key]) => ({
    value: Number(TipoParametro[key as keyof typeof TipoParametro]), // Convertimos explícitamente a número
    label: key.replace(/([A-Z])/g, ' $1').trim()
  }));

export const getTipoParametroLabel = (tipo: TipoParametro): string => {
  const labels: Record<TipoParametro, string> = {
    [TipoParametro.Marca]: 'Marca',
    [TipoParametro.Modelo]: 'Modelo',
    [TipoParametro.Familia]: 'Familia',
    [TipoParametro.Rubro]: 'Rubro',
    [TipoParametro.SubRubro]: 'Sub Rubro',
    [TipoParametro.Estado]: 'Estado',
    [TipoParametro.Condicion]: 'Condición'
  };

  return labels[tipo] || 'Desconocido';
};