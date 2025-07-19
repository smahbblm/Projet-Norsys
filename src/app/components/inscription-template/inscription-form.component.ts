// src/app/components/inscription.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
/*import {RouterOutlet} from '@angular/router';*/

// Angular Material Imports
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import{NavbarComponent} from '../navbar/navbar.component';
// Services
//import { InscriptionService } from '../../services/inscription.service';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatRadioModule,
    NavbarComponent,
    //MatProgressSpinnerModule,

  ],
  templateUrl: './inscription-form.component.html',
  styleUrls: ['./inscription-form.component.css']
})
export class InscriptionComponent {
  inscriptionForm: FormGroup;
  hidePassword = true;
  hideConfirmPassword = true;
  isLoading = false;

  constructor(

    private fb: FormBuilder,
    /*private inscriptionService: InscriptionService,*/
    private router: Router
  ) {
    this.inscriptionForm = this.fb.group({
      nomComplet: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      telephone: ['', [Validators.required, Validators.pattern(/^[0-9]{10}$/)]],
      motDePasse: ['', [Validators.required, Validators.minLength(6)]],
      confirmerMotDePasse: ['', [Validators.required]],
      role: ['client', Validators.required]
    }, {
      validators: this.passwordMatchValidator
    });
  }

  passwordMatchValidator(control: AbstractControl): {[key: string]: boolean} | null {
    const password = control.get('motDePasse');
    const confirmPassword = control.get('confirmerMotDePasse');

    if (password && confirmPassword && password.value !== confirmPassword.value) {
      return { passwordMismatch: true };
    }
    return null;
  }

  getErrorMessage(field: string): string {
    const control = this.inscriptionForm.get(field);
    if (control?.hasError('required')) {
      return 'Ce champ est requis';
    }
    if (control?.hasError('email')) {
      return 'Entrez une adresse email valide';
    }
    if (control?.hasError('minlength')) {
      return `Minimum ${control.errors?.['minlength']?.requiredLength} caractères`;
    }
    if (control?.hasError('pattern')) {
      return 'Format invalide (10 chiffres requis)';
    }
    if (field === 'confirmerMotDePasse' && this.inscriptionForm.hasError('passwordMismatch')) {
      return 'Les mots de passe ne correspondent pas';
    }
    return '';
  }
/*
  onSubmit() {
    if (this.inscriptionForm.valid) {
      this.isLoading = true;
      const formData = this.inscriptionForm.value;

      this.inscriptionService.inscrireUtilisateur(formData).subscribe({
        next: (response) => {
          console.log('Inscription réussie:', response);
          this.isLoading = false;
          // Rediriger vers la page de connexion
          this.router.navigate(['/login']);
        },
        error: (error) => {
          console.error('Erreur d\'inscription:', error);
          this.isLoading = false;
          // Afficher un message d'erreur à l'utilisateur
        }
      });
    } else {
      this.markFormGroupTouched();
    }
  }

  private markFormGroupTouched() {
    Object.keys(this.inscriptionForm.controls).forEach(field => {
      const control = this.inscriptionForm.get(field);
      control?.markAsTouched({ onlySelf: true });
    });
  }
};
*/
};
