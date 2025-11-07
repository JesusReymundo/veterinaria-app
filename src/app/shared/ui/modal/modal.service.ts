import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ModalKind = 'info' | 'confirm';

export interface ModalConfig {
  id: string;
  kind: ModalKind;
  title: string;
  message?: string;
  okText?: string;
  cancelText?: string;
  // Si regresa true el usuario confirmó; false = canceló/cerró.
  resolver?: (ok: boolean) => void;
}

@Injectable({ providedIn: 'root' })
export class ModalService {
  private queue: ModalConfig[] = [];
  private current$ = new BehaviorSubject<ModalConfig | null>(null);
  modal$ = this.current$.asObservable();

  openInfo(title: string, message?: string, okText = 'Entendido'): Promise<boolean> {
    return this.open({ kind: 'info', title, message, okText });
  }

  openConfirm(
    title: string,
    message = '¿Confirmas esta acción?',
    okText = 'Sí',
    cancelText = 'Cancelar'
  ): Promise<boolean> {
    return this.open({ kind: 'confirm', title, message, okText, cancelText });
  }

  private open(base: Omit<ModalConfig, 'id' | 'resolver'>): Promise<boolean> {
    return new Promise<boolean>((resolve) => {
      const cfg: ModalConfig = {
        ...base,
        id: `MOD-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        resolver: resolve,
      };
      this.queue.push(cfg);
      if (!this.current$.value) {
        this.current$.next(this.queue[0]);
      }
    });
  }

  /** Llamado por el contenedor al hacer clic en botones/cerrar */
  resolveCurrent(ok: boolean) {
    const cur = this.current$.value;
    if (cur?.resolver) cur.resolver(ok);
    this.queue.shift();
    this.current$.next(this.queue[0] ?? null);
  }
}
