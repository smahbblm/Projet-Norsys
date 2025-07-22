
import { Routes } from '@angular/router';
import { InscriptionComponent } from './components/inscription-template/inscription-form.component';

export const routes: Routes = [
  { path: 'inscription', component: InscriptionComponent },

  { path: '**', redirectTo: '/inscription' }
];
