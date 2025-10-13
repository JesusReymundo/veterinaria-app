import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CitaService } from '../../services/cita.service';

@Component({
  selector: 'app-cita-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cita-form.component.html',
  styleUrls: ['./cita-form.component.css']
})
export class CitaFormComponent {
  citaForm: FormGroup;

  constructor(private fb: FormBuilder, private citaService: CitaService) {
    this.citaForm = this.fb.group({
      nombreMascota: ['', Validators.required],
      dueno: ['', Validators.required],
      fecha: ['', Validators.required],
      hora: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.citaForm.valid) {
      this.citaService.registrarCita(this.citaForm.value);
      this.citaForm.reset();
      alert('✅ Cita registrada correctamente');
    }
  }
}
