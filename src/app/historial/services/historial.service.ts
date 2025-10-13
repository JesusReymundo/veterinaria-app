import { Injectable } from '@angular/core';
import { Historial } from '../models/historial.model';

@Injectable({
  providedIn: 'root'
})
export class HistorialService {
  private historiales: Historial[] = [];

  constructor() {
    const stored = localStorage.getItem('historial');
    if (stored) this.historiales = JSON.parse(stored);
  }

  obtenerPorMascota(idMascota: number): Historial[] {
    return this.historiales.filter(h => h.idMascota === idMascota);
  }

  agregar(historial: Historial): void {
    this.historiales.push(historial);
    localStorage.setItem('historial', JSON.stringify(this.historiales));
  }
}

