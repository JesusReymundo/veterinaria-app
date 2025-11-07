import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ModalService } from './modal.service';

@Component({
  selector: 'app-modal-container',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal-container.component.html',
  styleUrls: ['./modal-container.component.css'],
})
export class ModalContainerComponent {
  constructor(public modal: ModalService) {}

  onBackdropClick(e: MouseEvent) {
    // Cierra como "cancelado" solo si es confirm. Para info es igual a OK.
    const cur = (this as any).modal.current$.value;
    if (!cur) return;
    if (cur.kind === 'confirm') this.modal.resolveCurrent(false);
    else this.modal.resolveCurrent(true);
  }
}
