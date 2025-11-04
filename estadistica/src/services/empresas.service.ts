import api from '@/utils/axios';
import type {CreateEmpresaCommand, UpdateEmpresaCommand } from '@/types/empresas';
import { Empresa, Sucursal} from '@/types/empresas';

export const empresasService = {
    async getAll(): Promise<Empresa[]> {
        const response = await api.get('/empresas');
        return response.data.map((e: any) => Empresa.desde(e));
    },

    async getById(id: number): Promise<Empresa> {
        const response = await api.get(`/empresas/${id}`);
        return Empresa.desde(response.data);
    },

    async create(command: CreateEmpresaCommand): Promise<Empresa> {
        const response = await api.post('/empresas', command);
        return Empresa.desde(response.data);
    },

    async update(id: number, command: UpdateEmpresaCommand): Promise<Empresa> {
        const response = await api.put(`/empresas/${id}`, command);
        return Empresa.desde(response.data);
    },

    async delete(id: number): Promise<void> {
        await api.delete(`/empresas/${id}`);
    },

    async getSucursales(empresaId: number): Promise<Sucursal[]> {
        const response = await api.get(`/empresas/${empresaId}/sucursales`);
        return response.data;
    }
};