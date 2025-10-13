import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fechaBonita',
  standalone: true
})
export class FechaBonitaPipe implements PipeTransform {

  transform(value: string | Date): string {
    if (!value) return '';

    const fecha = new Date(value);

    // Configura opciones en español
    const opciones: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    };

    return fecha.toLocaleDateString('es-ES', opciones);
  }
}
