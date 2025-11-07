import { Injectable } from '@angular/core';
import { Cita, EstadoCita } from '../models/cita.model';

const STORAGE_KEY = 'citas';

@Injectable({ providedIn: 'root' })
export class CitaService {
  private citas: Cita[] = [];

  constructor() {
    this.load();

    // Semilla si está vacío
    if (this.citas.length === 0) {
      this.citas = [
        {
          id: 1,
          registroId: 'PET-000001',
          mascotaNombre: 'Toby',
          dueno: 'Reymundo',
          dniDueno: '12345678',
          fecha: new Date().toISOString().slice(0, 10),
          hora: '09:00',
          motivo: 'Control post quirúrgico',
          estado: 'PENDIENTE'
        },
        {
          id: 2,
          registroId: 'PET-000002',
          mascotaNombre: 'Michi',
          dueno: 'Paola',
          dniDueno: '87654321',
          fecha: new Date(Date.now() + 24 * 3600 * 1000).toISOString().slice(0, 10),
          hora: '10:00',
          motivo: 'Vacunación',
          estado: 'ATENDIDA'
        }
      ];
      this.save();
    }
  }

  // ------------ persistencia ------------
  private load(): void {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      this.citas = raw ? (JSON.parse(raw) as Cita[]) : [];
    } catch {
      this.citas = [];
    }
  }

  private save(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.citas));
  }

  private nextId(): number {
    return this.citas.reduce((m, c) => Math.max(m, c.id ?? 0), 0) + 1;
  }

  // ------------ API pública ------------
  /** Devuelve una copia de todas las citas (para no mutar por referencia). */
  listar(): Cita[] {
    return [...this.citas];
  }

  /** Cantidad de citas en una fecha ISO (YYYY-MM-DD). */
  countByDate(iso: string): number {
    return this.citas.filter(c => c.fecha === iso).length;
  }

  obtenerPorId(id: number): Cita | undefined {
    return this.citas.find(c => c.id === id);
  }

  crear(data: Omit<Cita, 'id'>): Cita {
    const nueva: Cita = { ...data, id: this.nextId() };
    this.citas.push(nueva);
    this.save();
    return nueva;
  }

  actualizar(id: number, cambios: Partial<Cita>): Cita | undefined {
    const idx = this.citas.findIndex(c => c.id === id);
    if (idx === -1) return undefined;
    this.citas[idx] = { ...this.citas[idx], ...cambios, id };
    this.save();
    return this.citas[idx];
  }

  cambiarEstado(id: number, estado: EstadoCita): void {
    this.actualizar(id, { estado });
  }

  eliminar(id: number): void {
    this.citas = this.citas.filter(c => c.id !== id);
    this.save();
  }
}
