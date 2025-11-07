import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

/** ====== MODELOS BÁSICOS ====== */
type Sexo = 'Macho' | 'Hembra';

interface Mascota {
  registroId: string;      // p.ej. PET-000001
  nombre: string;          // p.ej. Toby
  especie: string;         // p.ej. Perro
  raza?: string;
  color?: string;
  edad?: number;
  sexo?: Sexo;

  // dueño
  dueno: string;           // p.ej. Reymundo
  dniDueno: string;        // p.ej. 12345678
}

interface Atencion {
  registroId: string;      // PET-000001
  fecha: string;           // YYYY-MM-DD
  descripcion: string;     // p.ej. Vacunación anual
}

/** ====== COMPONENTE ====== */
@Component({
  selector: 'app-historial-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './historial-page.component.html',
  styleUrls: ['./historial-page.component.css']
})
export class HistorialPageComponent {

  /** ------------------ MOCKS ------------------ */
  /** Mascotas (puedes reemplazar con un servicio real) */
  private mascotasData: Mascota[] = [
    {
      registroId: 'PET-000001',
      nombre: 'Toby',
      especie: 'Perro',
      dueno: 'Reymundo',
      dniDueno: '12345678'
    },
    {
      registroId: 'PET-000002',
      nombre: 'Michi',
      especie: 'Gato',
      dueno: 'Paola',
      dniDueno: '87654321'
    },
    {
      registroId: 'PET-000003',
      nombre: 'Luna',
      especie: 'Conejo',
      dueno: 'Karla',
      dniDueno: '44556677'
    }
  ];

  /** Atenciones (puedes reemplazar con un servicio real) */
  private atencionesData: Atencion[] = [
    { registroId: 'PET-000001', fecha: '2025-09-01', descripcion: 'Vacunación anual' },
    { registroId: 'PET-000002', fecha: '2025-09-10', descripcion: 'Desparasitación' }
  ];

  /** ------------------ STATE (Signals) ------------------ */
  /** Texto de búsqueda (DNI o ID de registro) */
  query = signal<string>('');

  /** Dueño expandido en el acordeón (dni) */
  private _expandedDni = signal<string | null>(null);
  expandedDni = computed(() => this._expandedDni());

  /** Registro seleccionado (PET-0000xx) para mostrar atenciones */
  private _selRegistro = signal<string | null>(null);
  selRegistro = computed(() => this._selRegistro());

  /** ------------------ DERIVADOS ------------------ */
  /** Mascotas filtradas por query */
  private mascotasFiltradas = computed<Mascota[]>(() => {
    const q = (this.query() || '').trim().toLowerCase();
    if (!q) return this.mascotasData;

    // Búsqueda: por DNI del dueño o por ID de registro
    return this.mascotasData.filter(m =>
      m.dniDueno.toLowerCase().includes(q) ||
      m.registroId.toLowerCase().includes(q)
    );
  });

  /** Agrupación por dueño (para el acordeón) */
  owners = computed(() => {
    const map = new Map<string, { dni: string; nombre: string; mascotas: Mascota[] }>();
    for (const m of this.mascotasFiltradas()) {
      if (!map.has(m.dniDueno)) {
        map.set(m.dniDueno, { dni: m.dniDueno, nombre: m.dueno, mascotas: [] });
      }
      map.get(m.dniDueno)!.mascotas.push(m);
    }
    // Orden por nombre de dueño
    return Array.from(map.values()).sort((a, b) => a.nombre.localeCompare(b.nombre));
  });

  /** Atenciones del registro actualmente seleccionado */
  atencionesDeSeleccion = computed<Atencion[]>(() => {
    const reg = this._selRegistro();
    if (!reg) return [];
    return this.atencionesData
      .filter(a => a.registroId === reg)
      .sort((a, b) => a.fecha.localeCompare(b.fecha));
  });

  /** ------------------ MÉTODOS UI ------------------ */
  limpiarBusqueda() {
    this.query.set('');
    // Al limpiar, colapsamos y limpiamos selección
    this._expandedDni.set(null);
    this._selRegistro.set(null);
  }

  toggleOwner(dni: string) {
    this._selRegistro.set(null); // cada vez que abrimos un dueño, reseteamos selección
    this._expandedDni.set(this._expandedDni() === dni ? null : dni);
  }

  seleccionarMascota(registroId: string) {
    this._selRegistro.set(registroId);
  }

  /** Helpers para contadores */
  totalAtencionesOwner(dni: string): number {
    const regs = this.mascotasData
      .filter(m => m.dniDueno === dni)
      .map(m => m.registroId);
    return this.atencionesData.filter(a => regs.includes(a.registroId)).length;
  }

  totalAtencionesMascota(registroId: string): number {
    return this.atencionesData.filter(a => a.registroId === registroId).length;
  }

  selectedRegistro() {
    return this.selRegistro();
  }
}
