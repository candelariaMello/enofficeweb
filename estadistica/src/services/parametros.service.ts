import api from '@/utils/axios';
import { Parametro, TipoParametro } from '@/types/parametros';

export const parametrosService = {
  async getAll(): Promise<Parametro[]> {
    const response = await api.get('/parametros');
    return response.data.map((p: any) => ({
      ...p,
      fechaAlta: new Date(p.fechaAlta),
      fechaModificacion: p.fechaModificacion ? new Date(p.fechaModificacion) : null
    }));
  },

  async getByTipo(tipo: TipoParametro): Promise<Parametro> {
        const response = await api.get(`/parametros/by-tipo/${tipo}`);
        return response.data.map((s: any) => Parametro.desde(s));
    },

  async create(comando: Parametro): Promise<Parametro> {
    const response = await api.post('/parametros', comando);
    return response.data;
  },

  async update(id: number, comando: Parametro): Promise<Parametro> {
    const response = await api.put(`/parametros/${id}`, comando);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/parametros/${id}`);
  }
};