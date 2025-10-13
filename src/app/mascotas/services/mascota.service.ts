import { Injectable } from '@angular/core';
import { Mascota } from '../models/mascota.model';

@Injectable({
  providedIn: 'root'
})
export class MascotaService {
  private mascotas: Mascota[] = [];

  constructor() {
    const stored = localStorage.getItem('mascotas');
    if (stored) {
      this.mascotas = JSON.parse(stored);
    } else {
      // 🐶 Datos iniciales (semilla)
      this.mascotas = [
        { id: 1, nombre: 'Toby', especie: 'Perro', edad: 3, dueno: 'Reymundo' },
        { id: 2, nombre: 'Michi', especie: 'Gato', edad: 2, dueno: 'Paola' },
        { id: 3, nombre: 'Luna', especie: 'Conejo', edad: 1, dueno: 'Karla' }
      ];
      localStorage.setItem('mascotas', JSON.stringify(this.mascotas));
    }
  }

  obtenerMascotas(): Mascota[] {
    return this.mascotas;
  }

  registrarMascota(mascota: Mascota): void {
    mascota.id = Date.now();
    this.mascotas.push(mascota);
    localStorage.setItem('mascotas', JSON.stringify(this.mascotas));
  }

  eliminarMascota(id: number): void {
    this.mascotas = this.mascotas.filter(m => m.id !== id);
    localStorage.setItem('mascotas', JSON.stringify(this.mascotas));
  }
}
