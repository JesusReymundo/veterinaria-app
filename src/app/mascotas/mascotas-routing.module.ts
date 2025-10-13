import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MascotasPageComponent } from './components/mascotas-page/mascotas-page.component';

const routes: Routes = [
  { path: 'lista', component: MascotasPageComponent },
  { path: 'form', component: MascotasPageComponent }, // usa la misma página (form + lista)
  { path: '', redirectTo: 'lista', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MascotasRoutingModule {}
