import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ToastType = 'success' | 'info' | 'warning' | 'danger';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  timeout: number;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private _toasts = new BehaviorSubject<Toast[]>([]);
  toasts$ = this._toasts.asObservable();

  private push(t: Toast) {
    const arr = [...this._toasts.value, t];
    this._toasts.next(arr);
    if (t.timeout > 0) {
      setTimeout(() => this.dismiss(t.id), t.timeout);
    }
  }

  show(message: string, type: ToastType = 'info', timeout = 3000) {
    const id = crypto.randomUUID?.() ?? Math.random().toString(36).slice(2);
    this.push({ id, type, message, timeout });
  }

  success(msg: string, ms = 2500) { this.show(msg, 'success', ms); }
  info(msg: string, ms = 3000)    { this.show(msg, 'info', ms); }
  warn(msg: string, ms = 4000)    { this.show(msg, 'warning', ms); }
  error(msg: string, ms = 5000)   { this.show(msg, 'danger', ms); }

  dismiss(id: string) {
    this._toasts.next(this._toasts.value.filter(t => t.id !== id));
  }

  clear() { this._toasts.next([]); }
}
