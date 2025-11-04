class CashflowUtils {
  obtFechaColumna(col: string, addDay = false): Date {
    const day = parseInt(col.slice(0, 2), 10);
    const month = parseInt(col.slice(2, 4), 10) - 1; // Meses en JavaScript van de 0 a 11
    const year = parseInt(col.slice(4), 10);
    const date = new Date(year, month, day);
    if (addDay) {
      date.setDate(date.getDate() + 1);
    }
    return date;
  }

  // Función para obtener el día de la semana a partir de una fecha
  dayOfWeek(date: Date): number {
    return date.getDay() + 1; // Sumar 1 para que el domingo sea 1, lunes sea 2, etc.
  }

  obtTituloFechaColumna(pCol: string): string {
    try {
      // Convertir `pCol` (ddMMyyyy) en una fecha de JavaScript

      // Obtener el título según el día de la semana
      let titulo: string;
      switch (this.dayOfWeek(this.obtFechaColumna(pCol))) {
        case 1:
          titulo = 'Dom';
          break;
        case 2:
          titulo = 'Lun';
          break;
        case 3:
          titulo = 'Mar';
          break;
        case 4:
          titulo = 'Mie';
          break;
        case 5:
          titulo = 'Jue';
          break;
        case 6:
          titulo = 'Vie';
          break;
        case 7:
          titulo = 'Sab';
          break;
        default:
          titulo = '???';
          break;
      }

      // Modificar el valor de pCol y construir el resultado
      const day = pCol.slice(0, 2);
      const month = pCol.slice(2, 4);

      return `${titulo}  ${day}/${month}`;
    } catch {
      return '???';
    }
  }
}

export default new CashflowUtils();
