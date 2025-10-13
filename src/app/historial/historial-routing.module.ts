import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HistorialDetalleComponent } from './components/historial-detalle/historial-detalle.component';

const routes: Routes = [
  { path: '', component: HistorialDetalleComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HistorialRoutingModule {}
