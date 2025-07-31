import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { LoginData } from '../models/auth.model';
import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) { }

  login(logindata: LoginData) {
    return this.http.post(this.apiUrl + '/login', logindata);
  }

  saveUser(user: any, token: string): void {
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
    console.log('utilisateur sauvegardé:', user);
  }

  getCurrentUser(): any {
    const user = localStorage.getItem('user');
    if (user) {
      return JSON.parse(user);
    }
    return null;
  }

  isLoggedIn(): boolean {
    const user = this.getCurrentUser();
    return (user !== null);
  }

  logout(): void {
    localStorage.removeItem('user');
    localStorage.removeItem('token');
    console.log('Utilisateur déconnecté');
  }
}
