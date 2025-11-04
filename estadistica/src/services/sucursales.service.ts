import api from '@/utils/axios';
import type { CreateSucursalCommand, UpdateSucursalCommand } from '@/types/empresas';
import { Sucursal } from '@/types/empresas';

export const sucursalesService = {
   
    async getAll(): Promise<Sucursal[]> {
        const response = await api.get('/sucursales');
        return response.data.map((s: any) => Sucursal.desde(s));
    },

    async getById(id: number): Promise<Sucursal> {
        const response = await api.get(`/sucursales/${id}`);
        return Sucursal.desde(response.data);
    },

    async getByEmpresa(empresaId: number): Promise<Sucursal[]> {
        const response = await api.get(`/sucursales/by-empresa/${empresaId}`);
        return response.data.map((s: any) => Sucursal.desde(s));
    },

    async create(command: CreateSucursalCommand): Promise<Sucursal> {
        const response = await api.post('/sucursales', command);
        return Sucursal.desde(response.data);
    },

    async update(id: number, command: UpdateSucursalCommand): Promise<Sucursal> {
        const response = await api.put(`/sucursales/${id}`, command);
        return Sucursal.desde(response.data);
    },

    async delete(id: number): Promise<void> {
        await api.delete(`/sucursales/${id}`);
    }
};