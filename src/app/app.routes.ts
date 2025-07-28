
import { Routes } from '@angular/router';
import { InscriptionComponent } from './components/inscription-template/inscription-form.component';
import {HomePageComponent} from './components/home-page/home-page.component';
export const routes: Routes = [

  {path:"",component: HomePageComponent },
  {path:"inscription",component: InscriptionComponent}

  ];
