import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonToggleModule } from '@angular/material/button-toggle';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { CardComponent } from '../card/card.component';
import { GridComponent } from '../grid/grid.component';
import { ArtworkService } from '../../services/artwork.service';
import { Artwork } from '../../models/artwork.model';
import { listAnimation } from '../../animations/list.animation';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    MatProgressSpinnerModule,
    MatButtonToggleModule,
    MatIconModule,
    MatButtonModule,
    CardComponent,
    GridComponent,
  ],
  animations: [listAnimation],
  template: `
    <div class="home-container">
      <div class="toolbar">
        <h1 class="app-title">Art Explorer</h1>
        <mat-button-toggle-group [(value)]="viewMode" aria-label="View mode">
          <mat-button-toggle value="cards" aria-label="Cards view">
            <mat-icon>grid_view</mat-icon>
          </mat-button-toggle>
          <mat-button-toggle value="table" aria-label="Table view">
            <mat-icon>view_list</mat-icon>
          </mat-button-toggle>
        </mat-button-toggle-group>
      </div>

      @if (loading) {
        <div class="spinner-container">
          <mat-spinner diameter="56"></mat-spinner>
          <p>Loading artworks...</p>
        </div>
      }

      @if (!loading && viewMode === 'cards') {
        <div class="cards-grid" [@listAnimation]="artworks.length">
          @for (artwork of artworks; track artwork.id) {
            <div class="card-wrapper">
              <app-card
                [artwork]="artwork"
                (select)="navigateTo($event)"
              ></app-card>
            </div>
          }
        </div>
      }

      @if (!loading && viewMode === 'table') {
        <app-grid
          [artworks]="artworks"
          (select)="navigateTo($event)"
        ></app-grid>
      }
    </div>
  `,
  styles: [
    `
      .home-container {
        max-width: 1400px;
        margin: 0 auto;
        padding: 24px 16px;
      }
      .toolbar {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24px;
      }
      .app-title {
        font-size: 1.8rem;
        font-weight: 700;
        color: #3f51b5;
        margin: 0;
      }
      .spinner-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 60px 0;
        gap: 16px;
        color: #777;
      }
      .cards-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
        gap: 20px;
      }
      .card-wrapper {
        display: flex;
      }
    `,
  ],
})
export class HomeComponent implements OnInit {
  artworks: Artwork[] = [];
  loading = true;
  viewMode: 'cards' | 'table' = 'cards';

  constructor(
    private artworkService: ArtworkService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.artworkService.getArtworks(1, 24).subscribe({
      next: (response) => {
        this.artworks = response.data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  navigateTo(id: number): void {
    this.router.navigate(['/artwork', id]);
  }
}
