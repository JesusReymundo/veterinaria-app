import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { MascotaService } from '../../services/mascota.service';
import { Mascota } from '../../models/mascota.model';
import { ModalService } from '../../../shared/ui/modal/modal.service';

@Component({
  selector: 'app-mascota-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './mascota-form.component.html',
  styleUrls: ['./mascota-form.component.css']
})
export class MascotaFormComponent {

  @Output() registrada = new EventEmitter<Mascota>();

  // Lo que espera tu HTML: formData.*
  formData: Mascota = {
    dueno: '',
    dniDueno: '',
    telefono: '',
    email: '',
    direccion: '',
    nombre: '',
    especie: '',
    raza: '',
    sexo: 'M',
    color: '',
    edad: 0,
    notas: ''
  };

  especies = ['Perro', 'Gato', 'Conejo', 'Ave', 'Otro'];

  guardando = false;

  constructor(
    private mascotas: MascotaService,
    private modal: ModalService
  ) {}

  async guardar(form: NgForm): Promise<void> {
    if (form.invalid) {
      await this.modal.openInfo('Formulario incompleto', 'Completa los campos obligatorios.');
      return;
    }

    this.guardando = true;
    try {
      const creada = this.mascotas.registrarMascota(this.formData);
      this.registrada.emit(creada);
      form.resetForm({
        sexo: 'M',
        edad: 0
      });
      await this.modal.openInfo(
        'Registro exitoso',
        `Mascota registrada con ID ${creada.registroId}.`
      );
    } finally {
      this.guardando = false;
    }
  }
}
