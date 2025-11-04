import { ref, reactive } from 'vue';

// Definición de tipos
export type NotificationType = 'success' | 'error' | 'warning' | 'info';

export interface Notification {
  id: number;
  show: boolean;
  type: NotificationType;
  message: string;
  title?: string;
  duration: number;
  autoClose: boolean;
}

// Estado global para las notificaciones
const notifications = reactive<Notification[]>([]);
const notificationId = ref(0);

export const notificationService = {
  /**
   * Añade una notificación a la cola
   * @param {Partial<Notification>} notification - Objeto de notificación
   * @returns {number} - ID de la notificación
   */
  addNotification(notification: Partial<Notification>): number {
    const id = notificationId.value++;
    notifications.push({
      id,
      show: true,
      type: 'info',
      message: '',
      duration: 3000,
      autoClose: true,
      ...notification
    });
    return id;
  },

  /**
   * Elimina una notificación por su ID
   * @param {number} id - ID de la notificación
   */
  removeNotification(id: number): void {
    const index = notifications.findIndex(n => n.id === id);
    if (index !== -1) {
      notifications.splice(index, 1);
    }
  },

  /**
   * Muestra un mensaje de éxito
   * @param {string} message - Mensaje a mostrar
   * @param {string} title - Título opcional
   * @param {number} duration - Duración en ms
   * @returns {number} - ID de la notificación
   */
  success(message: string, title: string = '', duration: number = 3000): number {
    return this.addNotification({
      type: 'success',
      message,
      title,
      duration,
      autoClose: true
    });
  },

  /**
   * Muestra un mensaje de error
   * @param {string} message - Mensaje a mostrar
   * @param {string} title - Título opcional
   * @param {number} duration - Duración en ms
   * @returns {number} - ID de la notificación
   */
  error(message: string, title: string = '', duration: number = 5000): number {
    return this.addNotification({
      type: 'error',
      message,
      title,
      duration,
      autoClose: true
    });
  },

  /**
   * Muestra un mensaje de advertencia
   * @param {string} message - Mensaje a mostrar
   * @param {string} title - Título opcional
   * @param {number} duration - Duración en ms
   * @returns {number} - ID de la notificación
   */
  warning(message: string, title: string = '', duration: number = 4000): number {
    return this.addNotification({
      type: 'warning',
      message,
      title,
      duration,
      autoClose: true
    });
  },

  /**
   * Muestra un mensaje informativo
   * @param {string} message - Mensaje a mostrar
   * @param {string} title - Título opcional
   * @param {number} duration - Duración en ms
   * @returns {number} - ID de la notificación
   */
  info(message: string, title: string = '', duration: number = 3000): number {
    return this.addNotification({
      type: 'info',
      message,
      title,
      duration,
      autoClose: true
    });
  },

  /**
   * Muestra un mensaje de error específico para errores HTTP
   * @param {number} statusCode - Código de estado HTTP
   * @param {string} customMessage - Mensaje personalizado (opcional)
   * @returns {number} - ID de la notificación
   */
  httpError(statusCode: number, customMessage: string | null = null): number {
    let message: string;
    let title: string = 'Error de servidor';
    
    switch (statusCode) {
      case 400:
        message = customMessage || 'Solicitud incorrecta. Por favor, verifique los datos ingresados.';
        break;
      case 401:
        message = customMessage || 'No autorizado. Por favor, inicie sesión nuevamente.';
        break;
      case 403:
        message = customMessage || 'Acceso denegado. No tiene permisos para realizar esta acción.';
        break;
      case 404:
        message = customMessage || 'Recurso no encontrado.';
        break;
      case 500:
        message = customMessage || 'Error interno del servidor. Por favor, intente más tarde.';
        break;
      default:
        message = customMessage || `Error de servidor (${statusCode}). Por favor, intente más tarde.`;
    }

    return this.error(message, title);
  },

  // Getter para acceder a las notificaciones
  getNotifications(): Notification[] {
    return notifications;
  }
};

export default notificationService;