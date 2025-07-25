
import { Routes } from '@angular/router';
import { InscriptionComponent } from './components/inscription-template/inscription-form.component';
import {PageAcceuilComponent} from './components/page-acceuil/page-acceuil.component';
export const routes: Routes = [

  {path:"",component: PageAcceuilComponent },
  {path:"inscription",component: InscriptionComponent}

  ];
