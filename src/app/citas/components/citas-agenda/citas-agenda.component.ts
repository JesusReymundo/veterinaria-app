import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CitaService } from '../../services/cita.service';
import { Cita } from '../../models/cita.model';
import { FechaBonitaPipe } from '../../../shared/pipes/fecha-bonita.pipe';
import { ResaltarDirective } from '../../../shared/directives/resaltar.directive'; // ✅ Importación nueva

@Component({
  selector: 'app-citas-agenda',
  standalone: true,
  imports: [CommonModule, FechaBonitaPipe, ResaltarDirective], // ✅ Se incluye la directiva aquí
  templateUrl: './citas-agenda.component.html',
  styleUrls: ['./citas-agenda.component.css']
})
export class CitasAgendaComponent {
  citas: Cita[] = [];

  constructor(private citaService: CitaService) {
    this.citas = this.citaService.obtenerCitas();
  }

  eliminar(id: number): void {
    this.citaService.eliminarCita(id);
    this.citas = this.citaService.obtenerCitas();
  }
}
