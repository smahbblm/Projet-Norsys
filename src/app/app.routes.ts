// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { InscriptionComponent } from './components/inscription-template/inscription-form.component';
import {NavbarComponent} from './components/navbar/navbar.component';

export const routes: Routes = [
  { path: '',  component: NavbarComponent},
  { path: 'inscription', component: InscriptionComponent },

  { path: '**', redirectTo: '/inscription' }
];
