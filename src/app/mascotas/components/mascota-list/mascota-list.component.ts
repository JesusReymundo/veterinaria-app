import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Mascota } from '../../models/mascota.model';
import { MascotaService } from '../../services/mascota.service';

@Component({
  selector: 'app-mascota-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mascota-list.component.html',
  styleUrls: ['./mascota-list.component.css'],
})
export class MascotaListComponent {
  filtro = '';
  mascotas: Mascota[] = [];
  editId: number | null = null;
  editModel!: Mascota;

  especies = ['Perro', 'Gato', 'Conejo', 'Ave', 'Hámster', 'Tortuga', 'Otro'];
  sexos: Array<'M' | 'H'> = ['M', 'H'];

  constructor(private mascotaService: MascotaService) {
    this.refrescar();
  }

  private refrescar(): void {
    this.mascotas = this.mascotaService.obtenerMascotas();
  }

  get mascotasFiltradas(): Mascota[] {
    const q = this.filtro.trim().toLowerCase();
    if (!q) return this.mascotas;
    return this.mascotas.filter(m =>
      (m.id?.toString().includes(q)) ||
      (m.registroId ?? '').toLowerCase().includes(q) ||
      (m.nombre ?? '').toLowerCase().includes(q) ||
      (m.especie ?? '').toLowerCase().includes(q) ||
      (m.dueno ?? '').toLowerCase().includes(q) ||
      (m.dniDueno ?? '').toLowerCase().includes(q)
    );
  }

  trackById = (_: number, item: Mascota) => item.id ?? 0;

  editar(m: Mascota): void {
    if (!m.id) return;
    this.editId = m.id;
    this.editModel = { ...m }; // clon local
  }

  cancelarEdicion(): void {
    this.editId = null;
  }

  guardarEdicion(): void {
    if (!this.editId) return;

    // Validaciones básicas
    if (!this.editModel.nombre?.trim()) {
      alert('El nombre de la mascota es obligatorio.');
      return;
    }
    if (!this.editModel.especie?.trim()) {
      alert('La especie es obligatoria.');
      return;
    }
    if (!this.editModel.dueno?.trim()) {
      alert('El nombre del dueño es obligatorio.');
      return;
    }
    if ((this.editModel.edad ?? 0) < 0) {
      alert('La edad no puede ser negativa.');
      return;
    }

    // Actualizar
    const ok = this.mascotaService.actualizarMascota(
      this.editModel.id!,
      {
        nombre: this.editModel.nombre,
        especie: this.editModel.especie,
        raza: this.editModel.raza,
        sexo: this.editModel.sexo,
        color: this.editModel.color,
        edad: this.editModel.edad,
        dueno: this.editModel.dueno,
        dniDueno: this.editModel.dniDueno,
        email: this.editModel.email,
        direccion: this.editModel.direccion,
        notas: this.editModel.notas,
        estado: this.editModel.estado,
      }
    );

    if (!ok) {
      alert('No se pudo actualizar el registro.');
      return;
    }

    this.refrescar();
    this.editId = null;
  }

  eliminar(id?: number): void {
    if (id == null) return;
    if (confirm('¿Eliminar esta mascota?')) {
      this.mascotaService.eliminarMascota(id);
      this.refrescar();
    }
  }
}
