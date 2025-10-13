import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-historial-detalle',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './historial-detalle.component.html',
  styleUrls: ['./historial-detalle.component.css']
})
export class HistorialDetalleComponent {
  historial = [
    { mascota: 'Toby', fecha: '2025-09-01', descripcion: 'Vacunación anual' },
    { mascota: 'Michi', fecha: '2025-09-10', descripcion: 'Desparasitación' }
  ];
}

