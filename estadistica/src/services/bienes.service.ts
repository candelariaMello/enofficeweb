import api from '@/utils/axios';
import type { BienDeUso, FiltrosBienes, BienDeUsoEstadoHistorial } from '@/types/bienes';

export const bienesService = {
 
  async getAll(filtros?: FiltrosBienes): Promise<BienDeUso[]> {
    const response = await api.get<BienDeUso[]>('/bienesdeuso', { params: filtros });
    return response.data;
  },

  async getById(id: number): Promise<BienDeUso> {
    const response = await api.get<BienDeUso>(`/bienesdeuso/${id}`);
    return response.data;
  },

  async create(comando: BienDeUso): Promise<number> {
    const response = await api.post<number>('/bienesdeuso', comando);
    return response.data;
  },

  async update(id: number, comando: BienDeUso): Promise<BienDeUso> {
    const response = await api.put<BienDeUso>(`/bienesdeuso/${id}`, comando);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/bienesdeuso/${id}`);
  },

  async getHistorial(id: number): Promise<BienDeUsoEstadoHistorial[]> {
    const response = await api.get<BienDeUsoEstadoHistorial[]>(`/bienesdeuso/${id}/historial`);
    return response.data;
  },

  async exportar(filtros?: FiltrosBienes): Promise<Blob> {
    const response = await api.get('/bienesdeuso/export', {
      params: filtros,
      responseType: 'blob'
    });
    return response.data;
  },

  async descargarTemplate(): Promise<Blob> {
    const response = await api.get('/bienesdeuso/template', {
      responseType: 'blob'
    });
    return response.data;
  },

  async importar(formData: FormData): Promise<void> {
    await api.post('/bienesdeuso/import', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
  },

  async buscar(busqueda: string): Promise<BienDeUso[]> {
    const response = await api.get<BienDeUso[]>(`/bienesdeuso/buscar/${busqueda}`);
    return response.data;
  }
};