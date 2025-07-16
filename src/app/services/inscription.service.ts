// src/app/services/inscription.service.ts
import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

export interface UtilisateurInscription {
  nomComplet: string;
  email: string;
  telephone: string;
  motDePasse: string;
  confirmerMotDePasse: string;
  role: 'client' | 'prestataire';
}

export interface InscriptionResponse {
  success: boolean;
  message: string;
  utilisateur?: any;
  token?: string;
}

@Injectable({
  providedIn: 'root'
})
export class InscriptionService {
  private apiUrl = 'http://localhost:8080/api/auth'; // Remplacez par votre URL d'API

  private httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json'
    })
  };

  constructor(private http: HttpClient) { }

  inscrireUtilisateur(utilisateur: UtilisateurInscription): Observable<InscriptionResponse> {
    const url = `${this.apiUrl}/register`;

    const userData = {
      nomComplet: utilisateur.nomComplet,
      email: utilisateur.email,
      telephone: utilisateur.telephone,
      motDePasse: utilisateur.motDePasse,
      role: utilisateur.role
    };

    return this.http.post<InscriptionResponse>(url, userData, this.httpOptions)
      .pipe(
        catchError(this.handleError)
      );
  }

  verifierEmailExiste(email: string): Observable<boolean> {
    const url = `${this.apiUrl}/check-email`;
    return this.http.post<boolean>(url, { email }, this.httpOptions)
      .pipe(
        catchError(this.handleError)
      );
  }

  private handleError(error: any) {
    console.error('Erreur dans InscriptionService:', error);

    let errorMessage = 'Une erreur est survenue lors de l\'inscription';

    if (error.error instanceof ErrorEvent) {
      // Erreur côté client
      errorMessage = `Erreur: ${error.error.message}`;
    } else {
      // Erreur côté serveur
      switch (error.status) {
        case 400:
          errorMessage = 'Données invalides. Veuillez vérifier vos informations.';
          break;
        case 409:
          errorMessage = 'Cette adresse email est déjà utilisée.';
          break;
        case 500:
          errorMessage = 'Erreur serveur. Veuillez réessayer plus tard.';
          break;
        default:
          errorMessage = `Erreur ${error.status}: ${error.message}`;
      }
    }

    return throwError(() => new Error(errorMessage));
  }
}
