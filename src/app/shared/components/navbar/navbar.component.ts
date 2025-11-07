import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../../auth/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  private router = inject(Router);
  auth = inject(AuthService);

  // Atajos útiles para el template
  user$ = this.auth.user$;                 // observable del usuario
  get isLoggedIn() { return this.auth.isLoggedIn; } // boolean de sesión

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}

