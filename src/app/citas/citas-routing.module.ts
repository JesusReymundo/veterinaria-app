import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CitaFormComponent } from './components/cita-form/cita-form.component';
import { CitasAgendaComponent } from './components/citas-agenda/citas-agenda.component';

const routes: Routes = [
  { path: 'form', component: CitaFormComponent },
  { path: 'agenda', component: CitasAgendaComponent },
  { path: '', redirectTo: 'agenda', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CitasRoutingModule {}

