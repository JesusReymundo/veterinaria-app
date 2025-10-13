import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'fechaBonita',
  standalone: true
})
export class FechaPipe implements PipeTransform {
  transform(value: string): string {
    const fecha = new Date(value);
    return fecha.toLocaleDateString('es-PE', { year: 'numeric', month: 'long', day: 'numeric' });
  }
}
