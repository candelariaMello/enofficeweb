import api from '@common/utils/axios';
import type { LoginResponse } from '@/types/auth';

export async function login(jwtusername: string, jwtpassword: string): Promise<LoginResponse> {
  const response = await api.post<LoginResponse>('/login', {
    jwtusername,
    jwtpassword
  });
  return response.data;
}