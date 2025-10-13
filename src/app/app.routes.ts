import { Routes } from '@angular/router';
import { HistorialDetalleComponent } from './historial/components/historial-detalle/historial-detalle.component';

export const routes: Routes = [
  { path: '', redirectTo: '/mascotas', pathMatch: 'full' },

  {
    path: 'mascotas',
    loadChildren: () =>
      import('./mascotas/mascotas.module').then(m => m.MascotasModule)
  },
  {
    path: 'citas',
    loadChildren: () =>
      import('./citas/citas.module').then(m => m.CitasModule)
  },
  {
    path: 'historial',
    component: HistorialDetalleComponent
  },
  { path: '**', redirectTo: '/mascotas' }
];
