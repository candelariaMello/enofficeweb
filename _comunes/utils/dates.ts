interface FormatDateOptions {
  showTime?: boolean;
}

export const formatDate = (date: Date | string, options: FormatDateOptions = {}): string => {
  if (!date) return '';
  const d = new Date(date);
  
  const formatOptions: Intl.DateTimeFormatOptions = {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    ...(options.showTime ? {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false // Esto fuerza el formato de 24 horas
    } : {})
  };

  return d.toLocaleString('es-AR', formatOptions);
};

/**
 * Formats a date to YYYY-MM-DD format for HTML date inputs
 * @param date Date object or string to format
 * @returns formatted date string
 */
export const formatDateForInput = (date: Date | string | null): string => {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  
  return d.toISOString().split('T')[0];
};
