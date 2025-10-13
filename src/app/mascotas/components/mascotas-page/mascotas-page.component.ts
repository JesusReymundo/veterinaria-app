import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MascotaFormComponent } from '../mascota-form/mascota-form.component';
import { MascotaListComponent } from '../mascota-list/mascota-list.component';

@Component({
  selector: 'app-mascotas-page',
  standalone: true,
  imports: [CommonModule, MascotaFormComponent, MascotaListComponent],
  template: `
    <div class="container mt-4">
      <app-mascota-form></app-mascota-form>
      <hr>
      <app-mascota-list></app-mascota-list>
    </div>
  `
})
export class MascotasPageComponent {}
