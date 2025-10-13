import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MascotaService } from '../../services/mascota.service';
import { Mascota } from '../../models/mascota.model';

@Component({
  selector: 'app-mascota-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mascota-list.component.html',
  styleUrls: ['./mascota-list.component.css']
})
export class MascotaListComponent { 
  mascotas: Mascota[] = [];

  constructor(private mascotaService: MascotaService) {
    this.mascotas = this.mascotaService.obtenerMascotas();
  }

  eliminar(id: number): void {
    this.mascotaService.eliminarMascota(id);
    this.mascotas = this.mascotaService.obtenerMascotas();
  }
}
