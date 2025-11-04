import api from '@/utils/axios';
import { Producto } from '@/types/productos';

export const productosService = {
  async getAll(): Promise<Producto[]> {
    const response = await api.get('/productos');
    return response.data.map((p: any) => ({
      ...p,
      fechaAlta: new Date(p.fechaAlta),
      fechaModificacion: p.fechaModificacion ? new Date(p.fechaModificacion) : null
    }));
  },

  async create(comando: Producto): Promise<Producto> {
    const response = await api.post('/productos', comando);
    return response.data;
  },

  async update(id: number, comando: Producto): Promise<Producto> {
    const response = await api.put(`/productos/${id}`, comando);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/productos/${id}`);
  }
};