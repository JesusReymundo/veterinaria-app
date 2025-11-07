import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  // ✅ Plantilla inline (no depende de login.component.html)
  template: `
  <div class="d-flex justify-content-center align-items-center minvh">
    <div class="card shadow" style="min-width:360px;max-width:420px;width:100%;">
      <div class="card-header bg-primary text-white">
        <strong>Iniciar sesión</strong>
      </div>

      <div class="card-body">
        <form (ngSubmit)="onSubmit()">
          <div class="mb-3">
            <label class="form-label">Usuario</label>
            <input class="form-control" [(ngModel)]="username" name="username" required autofocus />
          </div>

          <div class="mb-3">
            <label class="form-label">Contraseña</label>
            <input type="password" class="form-control" [(ngModel)]="password" name="password" required />
          </div>

          <div class="text-danger small mb-2" *ngIf="error">{{ error }}</div>
          <button class="btn btn-primary w-100" type="submit">Ingresar</button>
        </form>
      </div>

      <div class="card-footer text-center">
        <a routerLink="/">Volver</a>
      </div>
    </div>
  </div>
  `,
  styles: [`
    .minvh { min-height: 80vh; }
  `]
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  username = '';
  password = '';
  error = '';

  onSubmit() {
    const ok = this.auth.login(this.username, this.password);
    if (!ok) {
      this.error = 'Usuario o contraseña inválidos';
      return;
    }
    const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') || '/mascotas/registrar';
    this.router.navigateByUrl(returnUrl);
  }
}
