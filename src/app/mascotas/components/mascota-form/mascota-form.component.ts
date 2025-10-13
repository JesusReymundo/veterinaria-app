import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MascotaService } from '../../services/mascota.service';
import { Mascota } from '../../models/mascota.model';

@Component({
  selector: 'app-mascota-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mascota-form.component.html',
  styleUrls: ['./mascota-form.component.css']
})
export class MascotaFormComponent {
  mascota: Mascota = { nombre: '', especie: '', edad: 0, dueno: '' };

  constructor(private mascotaService: MascotaService) {}

  guardar(): void {
    this.mascotaService.registrarMascota(this.mascota);
    this.mascota = { nombre: '', especie: '', edad: 0, dueno: '' }; // limpia form
    alert('Mascota registrada con éxito 🐶🐱');
  }
}
