import { Component } from '@angular/core';
import {NavbarComponent} from '../navbar/navbar.component';
import {PrestataireCartesComponent} from '../prestataire-cartes/prestataire-cartes.component';
import { SearchBarComponent } from '../search-bar/search-bar.component';

@Component({
  selector: 'app-home-page',

  standalone: true,
  imports: [SearchBarComponent ,PrestataireCartesComponent,NavbarComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.css'
})
export class HomePageComponent {




}
