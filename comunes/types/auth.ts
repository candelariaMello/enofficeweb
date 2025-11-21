export interface User {
  id: number;
  nombre: string;  
  rol: number;  
}

export interface LoginResponse {
  id: number;
  token: string;
  nombre: string;  
  rol: number;  
}