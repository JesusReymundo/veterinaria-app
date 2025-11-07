import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CitaService } from '../../services/cita.service';
import { MascotaService } from '../../../mascotas/services/mascota.service';
import { Mascota } from '../../../mascotas/models/mascota.model';
import { ModalService } from '../../../shared/ui/modal/modal.service';

@Component({
  selector: 'app-cita-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cita-form.component.html',
  styleUrls: ['./cita-form.component.css'],
})
export class CitaFormComponent {
  dniOrRegistro = '';
  opciones: Mascota[] = [];
  mascotaSeleccionada: Mascota | null = null;

  fecha = new Date().toISOString().slice(0, 10);
  hora = '09:00';
  motivo = '';
  notas = '';
  guardando = false;

  motivosPredef = [
    'Vacunación triple',
    'Vacunación cuádruple',
    'Desparasitación',
    'Chequeo general',
    'Control post quirúrgico',
    'Baño y grooming',
    'Otro',
  ];

  constructor(
    private citas: CitaService,
    private mascotas: MascotaService,
    private modal: ModalService
  ) {}

  buscarMascotas(): void {
    const q = this.dniOrRegistro.trim();
    this.opciones = [];
    this.mascotaSeleccionada = null;
    if (!q) return;

    const reg = this.mascotas.obtenerPorRegistro(q);
    if (reg) {
      this.opciones = [reg];
      this.mascotaSeleccionada = reg;
      return;
    }
    this.opciones = this.mascotas.obtenerPorDni(q);
    if (this.opciones.length === 1) this.mascotaSeleccionada = this.opciones[0];
  }

  seleccionar(m: Mascota) { this.mascotaSeleccionada = m; }

  limpiar(): void {
    this.dniOrRegistro = '';
    this.opciones = [];
    this.mascotaSeleccionada = null;
    this.fecha = new Date().toISOString().slice(0, 10);
    this.hora = '09:00';
    this.motivo = '';
    this.notas = '';
  }

  async guardar(): Promise<void> {
    if (!this.mascotaSeleccionada) {
      await this.modal.openInfo('Selecciona una mascota', 'Busca por DNI o Registro y elige una.');
      return;
    }
    if (!this.fecha || !this.hora) {
      await this.modal.openInfo('Faltan datos', 'Completa fecha y hora.');
      return;
    }

    const m = this.mascotaSeleccionada;
    this.guardando = true;
    const nueva = this.citas.crear({
      registroId: m.registroId!,
      mascotaNombre: m.nombre,
      dueno: m.dueno,
      dniDueno: m.dniDueno ?? '',
      fecha: this.fecha,
      hora: this.hora,
      motivo: this.motivo || 'Consulta',
      estado: 'PENDIENTE',
      notas: this.notas || undefined,
    });
    this.guardando = false;

    await this.modal.openInfo(
      'Cita creada',
      `Se registró la cita para ${nueva.mascotaNombre} el ${nueva.fecha} a las ${nueva.hora}. ✅`,
      'Perfecto'
    );
    this.limpiar();
  }
}
