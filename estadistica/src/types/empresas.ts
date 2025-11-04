export interface IEmpresa {
    id: number;
    nombre: string;
    logo?: string; // Base64 string for the image
    fechaAlta: Date;
    creadoPor?: string;
    fechaModificacion?: Date | null;
    sucursales?: ISucursal[];
}

export interface ISucursal {
    id: number;
    empresaId: number;
    nombre: string;
    direccion: string;
    email: string;
    telefono: string;
    responsable: string;
    centroDeCosto: string;
    fechaAlta: Date;
    creadoPor?: string;
    fechaModificacion?: Date | null;
}

export interface CreateEmpresaCommand {
    nombre: string;
    logo?: string;
}

export interface UpdateEmpresaCommand extends CreateEmpresaCommand {
    id: number;
}

export interface CreateSucursalCommand {
    empresaId: number;
    nombre: string;
    direccion: string;
    email: string;
    telefono: string;
    responsable: string;
    centroDeCosto: string;
}

export interface UpdateSucursalCommand extends Omit<CreateSucursalCommand, 'empresaId'> {
    id: number;
}

export class Empresa implements IEmpresa {
    id: number;
    nombre: string;
    logo?: string;
    fechaAlta: Date;
    creadoPor?: string;
    fechaModificacion?: Date | null;    
    sucursales?: Sucursal[];

    constructor(data?: Partial<IEmpresa>) {
        this.id = data?.id ?? 0;
        this.nombre = data?.nombre ?? '';
        this.logo = data?.logo;
        this.fechaAlta = data?.fechaAlta ?? new Date();
        this.creadoPor = data?.creadoPor;
        this.fechaModificacion = data?.fechaModificacion ?? null;        
        this.sucursales = data?.sucursales?.map(s => Sucursal.desde(s));
    }

    static crear(): Empresa {
        return new Empresa();
    }

    static desde(data: Partial<IEmpresa>): Empresa {
        return new Empresa(data);
    }

    toCreateCommand(): CreateEmpresaCommand {
        return {
            nombre: this.nombre.trim(),
            logo: this.logo
        };
    }

    toUpdateCommand(): UpdateEmpresaCommand {
        return {
            id: this.id,
            nombre: this.nombre.trim(),
            logo: this.logo
        };
    }
}

export class Sucursal implements ISucursal {
    id: number;
    empresaId: number;
    nombre: string;
    direccion: string;
    email: string;
    telefono: string;
    responsable: string;
    centroDeCosto: string;
    fechaAlta: Date;
    creadoPor?: string;
    fechaModificacion?: Date | null;

    constructor(data?: Partial<ISucursal>) {
        this.id = data?.id ?? 0;
        this.empresaId = data?.empresaId ?? 0;
        this.nombre = data?.nombre ?? '';
        this.direccion = data?.direccion ?? '';
        this.email = data?.email ?? '';
        this.telefono = data?.telefono ?? '';
        this.responsable = data?.responsable ?? '';
        this.centroDeCosto = data?.centroDeCosto ?? '';
        this.fechaAlta = data?.fechaAlta ?? new Date();
        this.creadoPor = data?.creadoPor;
        this.fechaModificacion = data?.fechaModificacion ?? null;
    }

    static crear(empresaId: number): Sucursal {
        return new Sucursal({ empresaId });
    }

    static desde(data: Partial<ISucursal>): Sucursal {
        return new Sucursal(data);
    }

    toCreateCommand(): CreateSucursalCommand {
        return {
            empresaId: this.empresaId,
            nombre: this.nombre.trim(),
            direccion: this.direccion.trim(),
            email: this.email.trim(),
            telefono: this.telefono.trim(),
            responsable: this.responsable.trim(),
            centroDeCosto: this.centroDeCosto.trim()
        };
    }

    toUpdateCommand(): UpdateSucursalCommand {
        return {
            id: this.id,
            ...this.toCreateCommand()
        };
    }
}