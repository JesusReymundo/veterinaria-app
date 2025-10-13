import { Directive, ElementRef, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appResaltar]',
  standalone: true
})
export class ResaltarDirective implements OnInit {
  @Input('appResaltar') fechaCita!: string; // Recibe la fecha de la cita desde el HTML

  constructor(private el: ElementRef) {}

  ngOnInit(): void {
    const hoy = new Date().toISOString().split('T')[0]; // Obtiene fecha actual en formato YYYY-MM-DD
    const esHoy = this.fechaCita === hoy;

    if (esHoy) {
      const elemento = this.el.nativeElement as HTMLElement;

      // Fondo y borde de atención
      elemento.style.backgroundColor = '#fff3cd';
      elemento.style.borderLeft = '4px solid #ffc107';
      elemento.style.transition = 'all 0.4s ease';
      elemento.style.boxShadow = '0 0 10px rgba(255, 193, 7, 0.4)';
      elemento.style.animation = 'resaltarParpadeo 2.5s infinite ease-in-out';
    }
  }
}

