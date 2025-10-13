import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistorialRoutingModule } from './historial-routing.module';
import { HistorialDetalleComponent } from './components/historial-detalle/historial-detalle.component';

@NgModule({
  imports: [
    CommonModule,
    HistorialRoutingModule,
    HistorialDetalleComponent
  ]
})
export class HistorialModule {}
