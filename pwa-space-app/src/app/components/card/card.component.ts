import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { Artwork } from '../../models/artwork.model';
import { ArtworkService } from '../../services/artwork.service';

@Component({
  selector: 'app-card',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule],
  template: `
    <mat-card class="artwork-card" (click)="select.emit(artwork.id)">
      <img
        mat-card-image
        [src]="artworkService.getImageUrl(artwork.image_id, 400)"
        [alt]="artwork.title"
        class="card-img"
        (error)="onImgError($event)"
      />
      <mat-card-content>
        <h3 class="card-title">{{ artwork.title }}</h3>
        <p class="card-artist">{{ artwork.artist_display }}</p>
        <p class="card-date">{{ artwork.date_display }}</p>
      </mat-card-content>
    </mat-card>
  `,
  styles: [
    `
      .artwork-card {
        cursor: pointer;
        transition: box-shadow 0.2s, transform 0.2s;
        height: 100%;
      }
      .artwork-card:hover {
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.18);
        transform: translateY(-4px);
      }
      .card-img {
        width: 100%;
        height: 220px;
        object-fit: cover;
        background: #f5f5f5;
      }
      .card-title {
        font-size: 1rem;
        font-weight: 600;
        margin: 8px 0 4px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .card-artist {
        font-size: 0.85rem;
        color: #555;
        margin: 0 0 2px;
        display: -webkit-box;
        -webkit-line-clamp: 2;
        -webkit-box-orient: vertical;
        overflow: hidden;
      }
      .card-date {
        font-size: 0.8rem;
        color: #888;
        margin: 0;
      }
    `,
  ],
})
export class CardComponent {
  @Input() artwork!: Artwork;
  @Output() select = new EventEmitter<number>();

  constructor(public artworkService: ArtworkService) {}

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).src = 'assets/no-image.png';
  }
}
