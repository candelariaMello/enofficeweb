import api from '@/utils/axios';
import { Inventario } from '@/types/inventarios';
import type { CreateInventarioCommand } from '@/types/inventarios';

export const inventariosService = {
  async getAll(filtros?: { empresaId?: number, sucursalId?: number, fechaDesde?: Date, fechaHasta?: Date }): Promise<Inventario[]> {
    const params = {
      ...filtros,
      fechaDesde: filtros?.fechaDesde?.toISOString(),
      fechaHasta: filtros?.fechaHasta?.toISOString()
    };

    const response = await api.get('/inventarios', { params });
    return response.data.map((s: any) => Inventario.desde(s));
  },

  async getById(id: number): Promise<Inventario> {
    const response = await api.get(`/inventarios/${id}`);
    return Inventario.desde(response.data);
  },

  async save(comando: CreateInventarioCommand): Promise<Inventario> {
    const response = await api.post('/inventarios', comando);
    return Inventario.desde(response.data);
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/inventarios/${id}`);
  }
};