// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { InscriptionComponent } from './components/inscription-template/inscription-form.component';

export const routes: Routes = [
  { path: '', redirectTo: '/inscription', pathMatch: 'full' },
  { path: 'inscription', component: InscriptionComponent },
  { path: '**', redirectTo: '/inscription' }
];
