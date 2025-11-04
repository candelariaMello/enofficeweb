export enum Rol {
    Admin = 1,
    Cliente = 2
}

export interface IUsuario {
    id: number;
    username: string;
    email: string;
    rol: Rol;
    activo: boolean;
    fechaAlta: Date;
    creadoPor?: string;
    fechaModificacion?: Date | null;
    password?: string; // Opcional en la interfaz ya que los usuarios existentes no lo tendrán
}

export interface CreateUsuarioCommand {
    username: string;
    email: string;
    password: string; // Requerido para la creación
    rol: Rol;
    activo: boolean;
}

export interface UpdateUsuarioCommand {
    id: number;
    username: string;
    email: string;
    password?: string; // Opcional para actualizaciones
    rol: Rol;
    activo: boolean;
}

export class Usuario implements IUsuario {
    id: number;
    username: string;
    email: string;
    rol: Rol;
    activo: boolean;
    fechaAlta: Date;
    creadoPor?: string;
    fechaModificacion?: Date | null;
    password?: string;

    constructor(data?: Partial<IUsuario>) {
        this.id = data?.id ?? 0;
        this.username = data?.username ?? '';
        this.email = data?.email ?? '';
        this.rol = data?.rol ?? Rol.Cliente;
        this.activo = data?.activo ?? true;
        this.fechaAlta = data?.fechaAlta ?? new Date();
        this.creadoPor = data?.creadoPor ?? '';
        this.fechaModificacion = data?.fechaModificacion ?? null;
        this.password = data?.password ?? '';
    }

    static crear(): Usuario {
        return new Usuario();
    }

    static desde(data: Partial<IUsuario>): Usuario {
        return new Usuario(data);
    }

    toCreateCommand(): CreateUsuarioCommand {
        if (!this.password) {
            throw new Error('La contraseña es requerida para nuevos usuarios');
        }

        return {
            username: this.username.trim(),
            email: this.email.trim(),
            password: this.password,
            rol: Number(this.rol),
            activo: this.activo
        };
    }

    toUpdateCommand(): UpdateUsuarioCommand {
        const comando: UpdateUsuarioCommand = {
            id: this.id,
            username: this.username.trim(),
            email: this.email.trim(),
            rol: Number(this.rol),
            activo: this.activo,
            password: ''
        };

        // Solo incluir password si fue proporcionado
        if (this.password) {
            comando.password = this.password;
        }

        return comando;
    }

    // Helper para las opciones del select
    static getRolOptions() {
        return Object.entries(Rol)
            .filter(([key]) => isNaN(Number(key))) // Filtramos solo las keys string
            .map(([key]) => ({
                value: Number(Rol[key as keyof typeof Rol]),
                label: key
            }));
    }

    // Helper para obtener la etiqueta del rol
    static getRolLabel(rol: Rol): string {
        const etiquetas: Record<Rol, string> = {
            [Rol.Admin]: 'Administrador',
            [Rol.Cliente]: 'Cliente'
        };
        return etiquetas[rol] || 'Desconocido';
    }
}