import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface User {
  username: string;
  nombre?: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _user$ = new BehaviorSubject<User | null>(this.readStorage());
  user$ = this._user$.asObservable();

  get isLoggedIn(): boolean {
    return !!this._user$.value;
  }

  login(username: string, password: string): boolean {
    // Demo: acepta cualquier usuario con cualquier contraseña
    const user: User = { username, nombre: username.toUpperCase() };
    localStorage.setItem('vet_user', JSON.stringify(user));
    this._user$.next(user);
    return true;
  }

  logout(): void {
    localStorage.removeItem('vet_user');
    this._user$.next(null);
  }

  private readStorage(): User | null {
    try {
      const raw = localStorage.getItem('vet_user');
      return raw ? JSON.parse(raw) as User : null;
    } catch {
      return null;
    }
  }
}
