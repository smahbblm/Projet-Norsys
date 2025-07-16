/*import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-inscription-template',
  standalone: true,
  imports: [MatCardModule,
            MatDividerModule
    ],
  templateUrl: './inscription-template.component.html',
  styleUrl: './inscription-template.component.css'
})
export class InscriptionTemplateComponent {

}*/




/*chat*/

import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatRadioModule } from '@angular/material/radio';
import { RouterModule } from '@angular/router'; // ← AJOUTEZ CETTE LIGNE
@Component({
  selector: 'app-inscription-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatRadioModule,
    RouterModule
  ],
  templateUrl: './inscription-form.component.html',
  styleUrls: ['./inscription-form.component.css']
})
export class InscriptionFormComponent {
  inscriptionForm: FormGroup;
  hidePassword = true;
  hideConfirmPassword = true;

  constructor(private fb: FormBuilder) {
    // Hna kancréiw le formulaire m3a les validations
    this.inscriptionForm = this.fb.group({
      nom: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      numTele: ['', [Validators.required, Validators.pattern(/^0[67][0-9]{8}$/)]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirm_password: ['', [Validators.required]],
      role: ['', [Validators.required]]
    }, {
      validators: this.passwordMatchValidator  // Validator personnalisé
    });
  }

  // Hadi fonction bach nverifiew wach les mots de passe mutabiqa
  passwordMatchValidator(control: AbstractControl): { [key: string]: boolean } | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirm_password');

    if (!password || !confirmPassword) {
      return null;
    }

    return password.value === confirmPassword.value ? null : { passwordMismatch: true };
  }

  // Fonction bash nkhabiw wla nbayniw mot de passe
  togglePasswordVisibility(): void {
    this.hidePassword = !this.hidePassword;
  }

  toggleConfirmPasswordVisibility(): void {
    this.hideConfirmPassword = !this.hideConfirmPassword;
  }

  // Hadi function katkhdem melli kanclickiw 3la bouton "S'inscrire"
  onSubmit(): void {
    if (this.inscriptionForm.valid) {
      const formData = this.inscriptionForm.value;
      console.log('✅ Données du formulaire:', formData);

      // Hna tqder tsifet les données l backend
      // this.authService.register(formData).subscribe(...)

      alert('Inscription réussie!');
    } else {
      console.log('❌ Formulaire invalide');
      this.markAllFieldsAsTouched();
    }
  }

  // Hadi bach nmarkiw ga3 les champs comme "touchés" bach tbyen les erreurs
  private markAllFieldsAsTouched(): void {
    Object.keys(this.inscriptionForm.controls).forEach(key => {
      const control = this.inscriptionForm.get(key);
      control?.markAsTouched();
    });
  }

  // Fonction utilitaire bach ncheckiw wach kayn error f champ
  hasError(fieldName: string, errorType: string): boolean {
    const field = this.inscriptionForm.get(fieldName);
    return !!(field && field.hasError(errorType) && field.touched);
  }

  // Fonction bach njib message d'erreur
  getErrorMessage(fieldName: string): string {
    const field = this.inscriptionForm.get(fieldName);

    if (field?.hasError('required')) {
      return `${fieldName} est requis`;  // ✅ Backticks مع template literal
    }
    if (field?.hasError('email')) {
      return 'Format email invalide';
    }
    if (field?.hasError('minlength')) {
      return `Minimum ${field.errors?.['minlength'].requiredLength} caractères`;  // ✅ Backticks
    }
    if (field?.hasError('pattern')) {
      return 'Format invalide';
    }

    return '';
  }
}
