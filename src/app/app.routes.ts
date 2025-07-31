import { Routes } from '@angular/router';
import {LoginComponent} from './components/login-page/login-page.component';
import { InscriptionComponent } from './components/inscription-template/inscription-form.component';
import {HomePageComponent} from './components/home-page/home-page.component';

export const routes: Routes = [

   {path:"",component: HomePageComponent },
   {path:"connexion",component: LoginComponent },
   {path:"inscription",component: InscriptionComponent}

  ];
