import { Component } from '@angular/core';
import {NavbarComponent} from '../navbar/navbar.component';
import {PrestataireCartesComponent} from '../prestataire-cartes/prestataire-cartes.component';
import { SearchBarComponent } from '../search-bar/search-bar.component';

@Component({
  selector: 'app-page-acceuil',
  imports: [SearchBarComponent ,PrestataireCartesComponent,NavbarComponent],
  templateUrl: './page-acceuil.component.html',
  styleUrl: './page-acceuil.component.css'
})
export class PageAcceuilComponent {




}
