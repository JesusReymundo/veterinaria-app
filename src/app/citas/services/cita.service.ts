import { Injectable } from '@angular/core';
import { Cita } from '../models/cita.model';

@Injectable({
  providedIn: 'root'
})
export class CitaService {
  private citas: Cita[] = [];

  constructor() {
    const stored = localStorage.getItem('citas');
    if (stored) {
      this.citas = JSON.parse(stored);
    } else {
      // 📅 Datos iniciales (semilla)
      this.citas = [
        { id: 1, nombreMascota: 'Toby', dueno: 'Reymundo', fecha: this.hoy(), hora: '10:00' },
        { id: 2, nombreMascota: 'Michi', dueno: 'Paola', fecha: this.sumarDias(1), hora: '09:30' },
        { id: 3, nombreMascota: 'Luna', dueno: 'Karla', fecha: this.sumarDias(2), hora: '14:00' }
      ];
      localStorage.setItem('citas', JSON.stringify(this.citas));
    }
  }

  obtenerCitas(): Cita[] {
    return this.citas;
  }

  registrarCita(cita: Cita): void {
    cita.id = Date.now();
    this.citas.push(cita);
    localStorage.setItem('citas', JSON.stringify(this.citas));
  }

  eliminarCita(id: number): void {
    this.citas = this.citas.filter(c => c.id !== id);
    localStorage.setItem('citas', JSON.stringify(this.citas));
  }

  // 🔧 Funciones utilitarias
  private hoy(): string {
    return new Date().toISOString().split('T')[0];
  }

  private sumarDias(dias: number): string {
    const fecha = new Date();
    fecha.setDate(fecha.getDate() + dias);
    return fecha.toISOString().split('T')[0];
  }
}

