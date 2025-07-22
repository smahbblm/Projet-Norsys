import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import {NavbarComponent} from './components/navbar/navbar.component';
import {RouterOutlet} from '@angular/router';
import {PrestataireCartesComponent} from './components/prestataire-cartes/prestataire-cartes.component';
import { InscriptionFormComponent } from './components/inscription-form/inscription-form.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component'; // adapte le chemin

@Component({
selector: 'app-root',
standalone: true,
  imports: [CommonModule, MatIconModule, NavbarComponent, RouterOutlet,PrestataireCartesComponent ,InscriptionFormComponent],
standalone: true, // <-- très important
  imports: [CommonModule, MatIconModule, NavbarComponent, RouterOutlet,SearchBarComponent],
templateUrl: './app.component.html',
styleUrls: ['./app.component.css']
})
export class AppComponent {
providers = [
  {
  name: 'Salon Jihane',
  title: 'Coiffeuse Styliste',
  rating: 5,
  reviews: 127,
  availability: "Disponible aujourd'hui",
  service: 'Coiffure',
  price: '€€',
  location: 'Adresse'
  },
  {
  name: 'Julie Fitness',
  title: 'Coach sportif',
  rating: 4.5,
  reviews: 95,
  availability: 'Disponible ce week-end',
  service: 'Fitness',
  price: '€€',
  location: 'Adresse'
  },
  {
  name: 'Maroc Voyages',
  title: 'Guide touristique',
  rating: 3.5,
  reviews: 90,
  availability: 'Disponible',
  service: 'Tourisme',
  price: '€€',
  location: 'Adresse'
  }
  ];
  getStars(rating: number): string[] {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return [
  ...Array(full).fill('★'),
  ...(half ? ['☆'] : []),
  ...Array(empty).fill('☆')
  ];
  }
}
