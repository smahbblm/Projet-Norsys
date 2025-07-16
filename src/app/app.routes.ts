import { Routes } from '@angular/router';
import { InscriptionFormComponent } from './components/inscription-template/inscription-form.component';

export const routes: Routes = [
   { path: 'login', component: InscriptionFormComponent }, // ← Route vers votre composant de connexion
  { path: '', redirectTo: '/inscription', pathMatch: 'full' },
  { path: 'inscription', component: InscriptionFormComponent },
  ];

