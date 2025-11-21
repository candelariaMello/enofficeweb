/* eslint-disable prettier/prettier */
import { isToday } from './index';

export const avatarText = (value: string) => {
  if (!value) return '';
  const nameArray = value.split(' ');

  return nameArray.map((word) => word.charAt(0).toUpperCase()).join('');
};

export const kFormatter = (num: number) => {
  const regex = /\B(?=(\d{3})+(?!\d))/g;

  return Math.abs(num) > 9999
    ? `${Math.sign(num) * +(Math.abs(num) / 1000).toFixed(1)}k`
    : Math.abs(num).toFixed(0).replace(regex, ',');
};

/**
 * Format and return date in Humanize format
 * Intl docs: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/format
 * Intl Constructor: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/DateTimeFormat
 * @param {String} value date to format
 * @param {Intl.DateTimeFormatOptions} formatting Intl object to format with
 */
export const formatDate = (
  value: string,
  formatting: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric', year: 'numeric' }
) => {
  if (!value) return value;

  return new Intl.DateTimeFormat('en-US', formatting).format(new Date(value));
};

/**
 * Return short human friendly month representation of date
 * Can also convert date to only time if date is of today (Better UX)
 * @param {String} value date to format
 * @param {Boolean} toTimeForCurrentDay Shall convert to time if day is today/current
 */
export const formatDateToMonthShort = (value: string, toTimeForCurrentDay = true) => {
  const date = new Date(value);
  let formatting: Record<string, string> = { month: 'short', day: 'numeric' };

  if (toTimeForCurrentDay && isToday(date)) formatting = { hour: 'numeric', minute: 'numeric' };

  return new Intl.DateTimeFormat('en-US', formatting).format(new Date(value));
};

/**
 * @param {Date} paramDate date to format
 * @param {String} format Shall convert to time if day is today/current
 */
export const dateToFormat = (paramDate: Date | null, format = 'DD/MM/YYYY') => {
  // Calculate date parts and replace instances in format string accordingly
  if (paramDate == null) return '';
  let formattedDate = format;
  formattedDate = formattedDate
    .toUpperCase()
    .replace('DD', (paramDate.getDate() < 10 ? '0' : '') + paramDate.getDate()); // Pad with '0' if needed
  formattedDate = formattedDate
    .toUpperCase()
    .replace('MM', (paramDate.getMonth() < 9 ? '0' : '') + (paramDate.getMonth() + 1)); // Months are zero-based
  formattedDate = formattedDate.toUpperCase().replace('YYYY', paramDate.getFullYear().toString());
  formattedDate = formattedDate.toUpperCase().replace('YY', paramDate.getFullYear().toString().substring(2));

  return formattedDate;
};

export const dateFromFormat = (userDate: string, format = 'DD/MM/YYYY') => {
  if (userDate) {
    let datePartIndex = format.toUpperCase().indexOf('YYYY');
    let yearSubString = 4;
    if (datePartIndex < 0) {
      datePartIndex = format.toUpperCase().indexOf('YY');
      yearSubString = 2;
    }
    let year = parseInt(userDate.substring(datePartIndex, datePartIndex + yearSubString));
    if (yearSubString == 2) {
      year += 2000;
    }

    datePartIndex = format.toUpperCase().indexOf('MM');
    const month = parseInt(userDate.substring(datePartIndex, datePartIndex + 2));

    datePartIndex = format.toUpperCase().indexOf('DD');
    const day = parseInt(userDate.substring(datePartIndex, datePartIndex + 2));

    if (format.toUpperCase().includes('HH:MM')) {
      const timePartIndex = format.toUpperCase().indexOf('HH:MM');
      const timePart = userDate.substring(timePartIndex, timePartIndex + 5).split(':');
      return new Date(year, month - 1, day, +timePart[0], +timePart[1]);
    } else {
      return new Date(year, month - 1, day);
    }
  }
  return null;
};

export const dateChangeFormat = (strDate: string, inputFormat: string, outputFormat: string) => {
  if (strDate) {
    const date = dateFromFormat(strDate, inputFormat);
    return dateToFormat(date, outputFormat);
  } else {
    return strDate;
  }
};

export const formatNumber = (value) => {
  if (typeof value === 'number') {
    return new Intl.NumberFormat('es-AR', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(value);
  }
  return value;
};
