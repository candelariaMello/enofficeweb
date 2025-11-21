import api from '@common/utils/axios';
import type { Usuario } from '@/types/usuarios';

interface ChangePasswordCommand {
  currentPassword: string
  newPassword: string
}

export const usuariosService = {
  async getAll(): Promise<Usuario[]> {
    const response = await api.get('/usuarios');
    return response.data;
  },

  async create(comando: any): Promise<Usuario> {
    const response = await api.post('/usuarios', comando);
    return response.data;
  },

  async update(id: number, comando: any): Promise<Usuario> {
    const response = await api.put(`/usuarios/${id}`, comando);
    return response.data;
  },

  async delete(id: number): Promise<void> {
    await api.delete(`/usuarios/${id}`);
  },

  changePassword(command: ChangePasswordCommand) {
    return api.put('/usuarios/change-password', command);
  }
};