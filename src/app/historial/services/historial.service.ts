import { Injectable } from '@angular/core';
import { Atencion } from '../models/atencion.model';

const STORAGE_KEY = 'historial_atenciones';

@Injectable({ providedIn: 'root' })
export class HistorialService {
  private atenciones: Atencion[] = [];

  constructor() {
    this.load();

    // Semilla si no hay datos (coinciden con tus mascotas PET-000001/2/3)
    if (this.atenciones.length === 0) {
      this.atenciones = [
        {
          id: 1,
          registroId: 'PET-000001',
          mascotaNombre: 'Toby',
          dueno: 'Reymundo',
          dniDueno: '12345678',
          fecha: '2025-09-01',
          descripcion: 'Vacunación anual'
        },
        {
          id: 2,
          registroId: 'PET-000002',
          mascotaNombre: 'Michi',
          dueno: 'Paola',
          dniDueno: '87654321',
          fecha: '2025-09-10',
          descripcion: 'Desparasitación'
        }
      ];
      this.save();
    }
  }

  // ---------- persistencia ----------
  private load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      this.atenciones = raw ? (JSON.parse(raw) as Atencion[]) : [];
    } catch {
      this.atenciones = [];
    }
  }
  private save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.atenciones));
  }
  private nextId(): number {
    return this.atenciones.reduce((m, a) => Math.max(m, a.id ?? 0), 0) + 1;
  }

  // ---------- API ----------
  listar(): Atencion[] {
    return [...this.atenciones].sort((a, b) => a.fecha.localeCompare(b.fecha));
  }

  porDni(dni: string): Atencion[] {
    const d = dni.trim();
    return this.listar().filter(a => a.dniDueno === d);
  }

  porRegistro(registroId: string): Atencion[] {
    const r = registroId.trim().toUpperCase();
    return this.listar().filter(a => a.registroId.toUpperCase() === r);
  }

  crear(data: Omit<Atencion, 'id'>): Atencion {
    const nueva: Atencion = { ...data, id: this.nextId() };
    this.atenciones.push(nueva);
    this.save();
    return nueva;
  }
}
