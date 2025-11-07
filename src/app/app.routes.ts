// src/app/app.routes.ts
import { Routes } from '@angular/router';

// Auth
import { authGuard } from './auth/auth.guard';
import { LoginComponent } from './auth/login/login.component';

// Mascotas
import { MascotaFormComponent } from './mascotas/components/mascota-form/mascota-form.component';
import { MascotaListComponent } from './mascotas/components/mascota-list/mascota-list.component';

// Citas
import { CitaFormComponent } from './citas/components/cita-form/cita-form.component';
import { CitasAgendaComponent } from './citas/components/citas-agenda/citas-agenda.component';

// Historial (vista por dueño → mascotas → atenciones)
import { HistorialPageComponent } from './historial/components/historial-page/historial-page.component';

export const routes: Routes = [
  // Público
  { path: 'login', component: LoginComponent, title: 'Iniciar sesión' },

  // Privado (protegido por guard)
  {
    path: '',
    canActivate: [authGuard],
    children: [
      { path: '', redirectTo: 'mascotas/registrar', pathMatch: 'full' },

      // Mascotas
      {
        path: 'mascotas/registrar',
        component: MascotaFormComponent,
        title: 'Registrar Mascota'
      },
      {
        path: 'mascotas/registros',
        component: MascotaListComponent,
        title: 'Registros de Mascotas'
      },

      // Citas
      {
        path: 'citas/generar',
        component: CitaFormComponent,
        title: 'Generar Cita'
      },
      {
        path: 'citas/agenda',
        component: CitasAgendaComponent,
        title: 'Agenda de Citas'
      },

      // Historial (por dueño → mascotas → atenciones)
      {
        path: 'historial',
        component: HistorialPageComponent,
        title: 'Historial de Atención'
      },
    ]
  },

  // Fallback
  { path: '**', redirectTo: '' }
];
