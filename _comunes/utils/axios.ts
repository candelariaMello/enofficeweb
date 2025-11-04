import axios from 'axios';
import { notificationService } from '@/services/notification.service';
import router from '@/router';
import getApiUrl from './api-url';

const api = axios.create({
  baseURL: `${getApiUrl()}`,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Agregar esta función helper al inicio del archivo, después de los imports
function tryParseJSON(jsonString: string) {
  try {
    const json = JSON.parse(jsonString);
    return { isValid: true, data: json };
  } catch (e) {
    return { isValid: false, data: null };
  }
}

// Modificar la sección del interceptor donde se manejan los errores
api.interceptors.response.use(
  response => response,
  error => {
    if (error.response) {
      const { status, data } = error.response;
      
      // Si data es un string, intentar parsearlo como JSON
      let processedData = data;
      if (typeof data === 'string') {
        const { isValid, data: parsedData } = tryParseJSON(data);
        if (isValid) {
          processedData = parsedData;
        }
      }

      // Para errores de autorización (401)
      if (status === 401 || status === 403) {
        // Primero limpiamos el token
        localStorage.removeItem('token');
        
        // Mostramos el mensaje
        notificationService.error('Sesión expirada. Por favor, inicie sesión nuevamente.');
        
        // Usamos nextTick o setTimeout para asegurar que la redirección ocurra después
        setTimeout(() => {
          router.push('/login');
        }, 0);
        
        return Promise.reject(processedData);
      }

      // Para errores de validación (400,500)
      if ((status === 500 || status === 400) && processedData.details) {
        notificationService.error(processedData.details);
        return Promise.reject(processedData);
      }
      
      // Para otros errores con mensaje específico
      if (processedData.message) {
        notificationService.error(processedData.message);
        return Promise.reject(processedData);
      }

      // Para errores de validación con estructura específica
      if (status === 400 && processedData.errors) {
        // Obtener todos los mensajes de error en un array
        const errorMessages = Object.values(processedData.errors)
          .flat()
          .filter(message => typeof message === 'string');
        
        // Mostrar cada mensaje de error
        errorMessages.forEach(message => {
          notificationService.error(message);
        });
        
        return Promise.reject(processedData);
      }

      // Mensajes específicos según el código de estado
      switch (status) {
        case 400:
          notificationService.error('Los datos enviados no son válidos. Por favor, revise la información.');
          break;
        case 404:
          notificationService.error('No se encontró el recurso solicitado.');
          break;
        case 500:
          notificationService.error('Ocurrió un error en el servidor. Por favor, intente nuevamente más tarde.');
          break;
        default:
          notificationService.error('Ocurrió un error inesperado. Por favor, intente nuevamente.');
      }
      return Promise.reject(data);
    }
    
    // Para errores de red o cuando no hay respuesta del servidor
    if (error.request) {
      notificationService.error('No se pudo establecer conexión con el servidor. Por favor, verifique su conexión a internet.');
    } else {
      notificationService.error('Ocurrió un error al procesar la solicitud. Por favor, intente nuevamente.');
    }
    return Promise.reject(error);
  }
);

export default api;