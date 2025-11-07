import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, Toast } from './toast.service';

@Component({
  selector: 'app-toast-container',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast-container.component.html',
  styleUrls: ['./toast-container.component.css']
})
export class ToastContainerComponent {
  toasts: Toast[] = [];
  constructor(private toast: ToastService) {
    this.toast.toasts$.subscribe(ts => this.toasts = ts);
  }

  trackByToast = (_: number, t: Toast) => t.id;
  dismiss(id: string) { this.toast.dismiss(id); }
}
