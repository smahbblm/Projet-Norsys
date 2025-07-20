import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-prestataire-cartes',
  standalone: true,
  imports: [CommonModule, MatIconModule],
  templateUrl: './prestataire-cartes.component.html',
  styleUrls: ['./prestataire-cartes.component.css'] // attention au "s"
})
export class PrestataireCartesComponent {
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
