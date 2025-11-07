import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CitaService } from '../../services/cita.service';
import { Cita, EstadoCita } from '../../models/cita.model';

// UI reutilizable (modal) y pipe de fecha “bonita”
import { ModalComponent } from '../../../shared/ui/modal/modal.component';
import { FechaBonitaPipe } from '../../../shared/pipes/fecha-bonita.pipe';

type DiaCalendario = {
  day: number;        // número de día (1..31)
  iso: string;        // YYYY-MM-DD
  inMonth: boolean;   // si pertenece al mes visible
  isToday: boolean;   // si coincide con hoy
  count: number;      // cantidad de citas ese día
  sample: number[];   // arreglo dummy solo para dibujar puntitos
};

@Component({
  selector: 'app-citas-agenda',
  standalone: true,
  imports: [CommonModule, FormsModule, ModalComponent, FechaBonitaPipe],
  templateUrl: './citas-agenda.component.html',
  styleUrls: ['./citas-agenda.component.css']
})
export class CitasAgendaComponent {
  // --------- estado UI ----------
  hoy = new Date();
  mesBase = new Date();               // fecha “ancla” del mes que se muestra
  fechaFiltro: string | null = null;  // YYYY-MM-DD seleccionada
  query = '';                         // texto de búsqueda
  diasSemana = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  // grid plano (7 * 5/6 = 35/42 celdas)
  celdasMes: DiaCalendario[] = [];

  // citas y helpers
  citas: Cita[] = [];
  estadoTmp: Record<number, EstadoCita> = {};

  // modal de detalle
  @ViewChild('detalleModal') detalleModal?: ModalComponent;
  citaSeleccionada?: Cita;
  modalTitulo = 'Detalle de cita';

  constructor(private citasSrv: CitaService) {
    this.recargar();
  }

  // ----------------- MÉTODOS DE CONSTRUCCIÓN -----------------
  private recargar(): void {
    this.citas = this.citasSrv.listar();
    this.citas.forEach(c => {
      if (c.id != null) this.estadoTmp[c.id] = c.estado;
    });
    this.buildGrid();
  }

  private buildGrid(): void {
    const year = this.mesBase.getFullYear();
    const month = this.mesBase.getMonth(); // 0..11

    // 1) primer día del mes y qué día de la semana cae (lunes=0)
    const firstOfMonth = new Date(year, month, 1);
    const startWeekday = (firstOfMonth.getDay() + 6) % 7; // conv a lunes=0

    // 2) cuántos días tiene el mes y el anterior
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysPrevMonth = new Date(year, month, 0).getDate();

    // 3) queremos 42 celdas (6 filas) para que siempre quede prolijo
    const totalCells = 42;

    const arr: DiaCalendario[] = [];
    for (let i = 0; i < totalCells; i++) {
      const inMonth = i >= startWeekday && i < startWeekday + daysInMonth;
      let day: number;
      let date: Date;

      if (inMonth) {
        day = i - startWeekday + 1;
        date = new Date(year, month, day);
      } else if (i < startWeekday) {
        day = daysPrevMonth - (startWeekday - 1 - i);
        date = new Date(year, month - 1, day);
      } else {
        day = i - (startWeekday + daysInMonth) + 1;
        date = new Date(year, month + 1, day);
      }

      const iso = date.toISOString().slice(0, 10);
      const isToday = this.isSameDate(date, this.hoy);
      const count = this.citasSrv.countByDate(iso);

      arr.push({
        day,
        iso,
        inMonth,
        isToday,
        count,
        sample: Array(Math.min(count, 6)).fill(0)
      });
    }

    this.celdasMes = arr;
  }

  private isSameDate(a: Date, b: Date): boolean {
    return a.getFullYear() === b.getFullYear() &&
           a.getMonth() === b.getMonth() &&
           a.getDate() === b.getDate();
  }

  // ----------------- NAVEGACIÓN MES -----------------
  cambiarMes(delta: number): void {
    this.mesBase = new Date(this.mesBase.getFullYear(), this.mesBase.getMonth() + delta, 1);
    this.buildGrid();
  }

  tituloMes(): string {
    return this.mesBase.toLocaleDateString('es-PE', { month: 'long', year: 'numeric' });
  }

  seleccionarDia(iso: string): void {
    this.fechaFiltro = iso;
  }

  limpiarFecha(): void {
    this.fechaFiltro = null;
  }

  // ----------------- LISTA / FILTRO -----------------
  citasFiltradas(): Cita[] {
    let data = this.citas.slice();

    if (this.fechaFiltro) {
      data = data.filter(c => c.fecha === this.fechaFiltro);
    }

    const q = this.query.trim().toLowerCase();
    if (q) {
      data = data.filter(c =>
        (c.mascotaNombre || '').toLowerCase().includes(q) ||
        (c.dueno || '').toLowerCase().includes(q) ||
        (c.dniDueno || '').toLowerCase().includes(q) ||
        (c.motivo || '').toLowerCase().includes(q)
      );
    }

    // ordenar por fecha+hora asc
    return data.sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
  }

  trackById = (_: number, it: Cita) => it.id ?? 0;

  // ----------------- ACCIONES -----------------
  cambiarEstado(id: number, estado: EstadoCita): void {
    this.citasSrv.cambiarEstado(id, estado);
    this.recargar();
  }

  eliminar(id: number): void {
    if (!confirm('¿Eliminar esta cita?')) return;
    this.citasSrv.eliminar(id);
    this.recargar();
  }

  abrirModalDetalle(c: Cita): void {
    this.citaSeleccionada = c;
    this.modalTitulo = `Cita de ${c.mascotaNombre}`;
    this.detalleModal?.open();
  }
}
