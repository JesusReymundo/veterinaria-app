import { Injectable } from '@angular/core';
import { Mascota } from '../models/mascota.model';

const STORAGE_KEY = 'mascotas';

@Injectable({
  providedIn: 'root'
})
export class MascotaService {
  private mascotas: Mascota[] = [];

  constructor() {
    this.load();

    // Semilla inicial si está vacío
    if (this.mascotas.length === 0) {
      this.mascotas = [
        {
          id: 1,
          registroId: 'PET-000001',
          nombre: 'Toby',
          especie: 'Perro',
          raza: 'Mestizo',
          sexo: 'M',
          color: 'Marrón',
          edad: 3,
          dueno: 'Reymundo',
          dniDueno: '12345678',
          telefono: '999111222',
          email: 'rey@example.com',
          direccion: 'Av. Siempre Viva 123',
          fechaRegistro: this.hoyISO(),
          estado: 'ACTIVO',
          notas: 'Sociable, sin alergias conocidas.'
        },
        {
          id: 2,
          registroId: 'PET-000002',
          nombre: 'Michi',
          especie: 'Gato',
          raza: 'Siames',
          sexo: 'H',
          color: 'Crema',
          edad: 2,
          dueno: 'Paola',
          dniDueno: '87654321',
          telefono: '988777666',
          email: 'paola@example.com',
          direccion: 'Jr. Los Olivos 456',
          fechaRegistro: this.hoyISO(),
          estado: 'ACTIVO'
        },
        {
          id: 3,
          registroId: 'PET-000003',
          nombre: 'Luna',
          especie: 'Conejo',
          raza: 'Enano',
          sexo: 'H',
          color: 'Blanco',
          edad: 1,
          dueno: 'Karla',
          dniDueno: '44556677',
          telefono: '987654321',
          email: 'karla@example.com',
          direccion: 'Mz A Lt 7',
          fechaRegistro: this.hoyISO(),
          estado: 'ACTIVO'
        }
      ];
      this.save();
    }
  }

  /* =======================
   * Lectura / Persistencia
   * ======================= */
  private load(): void {
    try {
      if (typeof window === 'undefined') return;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.mascotas));
    } catch {
      // no-op: evita romper en navegadores en modo privado o tests
    }
  }

  private save(): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.mascotas));
  }

  private hoyISO(): string {
    return new Date().toISOString().slice(0, 10);
  }

  /* =======================
   * Helpers de ID
   * ======================= */
  private nextRegistroId(): string {
    // Busca el mayor correlativo PET-000xyz y +1
    const max = this.mascotas
      .map(m => m.registroId)
      .filter((r): r is string => !!r)
      .map(r => Number(r.replace(/^PET-/, '')))
      .reduce((a, b) => Math.max(a, b), 0);

    const next = (max + 1).toString().padStart(6, '0');
    return `PET-${next}`;
  }

  private nextNumericId(): number {
    const max = this.mascotas.reduce((a, b) => Math.max(a, b.id ?? 0), 0);
    return max + 1;
  }

  /* =======================
   * CRUD básico
   * ======================= */

  /** Lista completa (copia) */
  obtenerMascotas(): Mascota[] {
    // devuelve una copia para evitar mutaciones accidentales
    return [...this.mascotas];
  }

  /** Por ID numérico */
  obtenerPorId(id: number): Mascota | undefined {
    return this.mascotas.find(m => m.id === id);
  }

  /** Por registroId (PET-000xxx) */
  obtenerPorRegistro(registroId: string): Mascota | undefined {
    return this.mascotas.find(m => m.registroId === registroId);
  }

  /** Crear (autogenera id y registroId) */
  registrarMascota(mascota: Mascota): Mascota {
    const nueva: Mascota = {
      ...mascota,
      id: this.nextNumericId(),
      registroId: this.nextRegistroId(),
      fechaRegistro: this.hoyISO(),
      estado: mascota.estado ?? 'ACTIVO'
    };

    this.mascotas.push(nueva);
    this.save();
    return nueva;
  }

  /** Actualizar */
  actualizarMascota(id: number, cambios: Partial<Mascota>): Mascota | undefined {
    const idx = this.mascotas.findIndex(m => m.id === id);
    if (idx === -1) return undefined;

    const actual = this.mascotas[idx];
    const actualizado: Mascota = {
      ...actual,
      ...cambios,
      id: actual.id, 
      registroId: actual.registroId 
    };

    this.mascotas[idx] = actualizado;
    this.save();
    return actualizado;
  }

  /** Eliminar (lógico u físico; aquí físico) */
  eliminarMascota(id: number): void {
    this.mascotas = this.mascotas.filter(m => m.id !== id);
    this.save();
  }

  /** Cambia estado ACTIVO/INACTIVO sin borrar */
  setEstado(id: number, estado: 'ACTIVO' | 'INACTIVO'): Mascota | undefined {
    return this.actualizarMascota(id, { estado });
  }

  /** Búsqueda flexible por texto (nombre, especie, dueño, registroId, DNI) */
  buscar(query: string): Mascota[] {
    const q = query.trim().toLowerCase();
    if (!q) return this.obtenerMascotas();

    return this.mascotas.filter(m => {
      return (
        (m.nombre ?? '').toLowerCase().includes(q) ||
        (m.especie ?? '').toLowerCase().includes(q) ||
        (m.dueno ?? '').toLowerCase().includes(q) ||
        (m.registroId ?? '').toLowerCase().includes(q) ||
        (m.dniDueno ?? '').toLowerCase().includes(q)
      );
    });
  }

  /** Búsqueda directa por DNI del dueño */
  obtenerPorDni(dni: string): Mascota[] {
    const d = dni.trim();
    return this.mascotas.filter(m => (m.dniDueno ?? '') === d);
  }
}
