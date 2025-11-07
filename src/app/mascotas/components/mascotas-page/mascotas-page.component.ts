import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Mascota } from '../../models/mascota.model';
import { MascotaService } from '../../services/mascota.service';
import { MascotaFormComponent } from '../mascota-form/mascota-form.component';
import { MascotaListComponent } from '../mascota-list/mascota-list.component';

@Component({
  selector: 'app-mascotas-page',
  standalone: true,
  imports: [CommonModule, MascotaFormComponent, MascotaListComponent],
  templateUrl: './mascotas-page.component.html'
})
export class MascotasPageComponent {
  mascotas: Mascota[] = [];

  constructor(private mascotaSrv: MascotaService) {
    this.refrescar();
  }

  private refrescar(): void {
    this.mascotas = this.mascotaSrv.obtenerMascotas();
  }

  onRegistrada(): void {
    // Se llamó desde el form cuando se registró una mascota
    this.refrescar();
  }

  onEliminar(id: number): void {
    this.mascotaSrv.eliminarMascota(id);
    this.refrescar();
  }
}
