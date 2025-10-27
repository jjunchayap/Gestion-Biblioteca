import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fechaDevolucion'
})
export class FechaDevolucionPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    if (!value) return null;

    const parseDate = (v: unknown): Date | null => {
      if (v instanceof Date) return v;
      if (typeof v === 'number') return new Date(v);
      if (typeof v === 'string') {
        const d = new Date(v);
        return isNaN(d.getTime()) ? null : d;
      }
      return null;
    };

    const fecha = parseDate(value);
    if (!fecha) return null;

    // Normalizar fechas a mediodía/local para evitar errores por horario de verano
    const normalize = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
    const hoy = normalize(new Date());
    const fechaPrestamo = normalize(fecha);

    const msPorDia = 1000 * 60 * 60 * 24;
    const diasTranscurridos = Math.floor((+hoy - +fechaPrestamo) / msPorDia);

    // Más de 3 días de préstamo se considera retraso
    const diasRetraso = Math.max(0, diasTranscurridos - 3);

    // Formatear fecha como DD/MM/YYYY
    const dd = String(fecha.getDate()).padStart(2, '0');
    const mm = String(fecha.getMonth() + 1).padStart(2, '0');
    const yyyy = fecha.getFullYear();

    return `${dd}/${mm}/${yyyy}${diasRetraso > 0 ? ' - Retraso: ' + diasRetraso + ' días' : ' - A tiempo'}`;
  }

}



