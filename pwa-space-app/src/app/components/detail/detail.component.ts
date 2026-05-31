import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { ArtworkService } from '../../services/artwork.service';
import { Artwork } from '../../models/artwork.model';
import { fadeIn } from '../../animations/list.animation';

@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [
    CommonModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatIconModule,
    MatExpansionModule,
    MatChipsModule,
    MatDividerModule,
  ],
  animations: [fadeIn],
  template: `
    @if (loading) {
      <div class="spinner-container">
        <mat-spinner diameter="56"></mat-spinner>
      </div>
    }

    @if (!loading && artwork) {
      <div class="detail-container" [@fadeIn]>
        <div class="detail-header">
          <h1 class="artwork-title">{{ artwork.title }}</h1>
          <button mat-stroked-button color="primary" (click)="goBack()">
            <mat-icon>arrow_back</mat-icon>
            Back
          </button>
        </div>

        <mat-divider></mat-divider>

        <div class="detail-body">
          <div class="image-section">
            @if (artwork.image_id) {
              <img
                [src]="artworkService.getImageUrl(artwork.image_id, 843)"
                [alt]="artwork.title"
                class="artwork-image"
                (error)="onImgError($event)"
              />
            } @else {
              <div class="no-image">No image available</div>
            }
          </div>

          <div class="info-section">
            <div class="basic-info">
              <p><strong>Artist:</strong> {{ artwork.artist_display || 'Unknown' }}</p>
              <p><strong>Date:</strong> {{ artwork.date_display || 'Unknown' }}</p>
              <p><strong>Medium:</strong> {{ artwork.medium_display || 'Unknown' }}</p>
            </div>

            <button
              mat-raised-button
              color="primary"
              class="show-details-btn"
              (click)="showDetails = !showDetails"
            >
              <mat-icon>{{ showDetails ? 'expand_less' : 'expand_more' }}</mat-icon>
              {{ showDetails ? 'Hide details' : 'Show all details' }}
            </button>

            @if (showDetails) {
              <mat-accordion class="details-accordion" [@fadeIn]>
                <mat-expansion-panel expanded>
                  <mat-expansion-panel-header>
                    <mat-panel-title>Artwork Information</mat-panel-title>
                  </mat-expansion-panel-header>
                  <div class="detail-grid">
                    <div class="detail-item">
                      <span class="label">Department</span>
                      <span class="value">{{ artwork.department_title || '—' }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="label">Place of Origin</span>
                      <span class="value">{{ artwork.place_of_origin || '—' }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="label">Dimensions</span>
                      <span class="value">{{ artwork.dimensions || '—' }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="label">Style</span>
                      <span class="value">{{ artwork.style_title || '—' }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="label">Credit Line</span>
                      <span class="value">{{ artwork.credit_line || '—' }}</span>
                    </div>
                  </div>
                </mat-expansion-panel>

                <mat-expansion-panel>
                  <mat-expansion-panel-header>
                    <mat-panel-title>Description</mat-panel-title>
                  </mat-expansion-panel-header>
                  <div
                    class="description"
                    [innerHTML]="artwork.description || 'No description available.'"
                  ></div>
                </mat-expansion-panel>
              </mat-accordion>
            }
          </div>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .spinner-container {
        display: flex;
        justify-content: center;
        padding: 80px 0;
      }
      .detail-container {
        max-width: 1100px;
        margin: 0 auto;
        padding: 24px 16px;
      }
      .detail-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        gap: 16px;
        margin-bottom: 16px;
      }
      .artwork-title {
        font-size: 1.6rem;
        font-weight: 700;
        color: #333;
        margin: 0;
        flex: 1;
      }
      .detail-body {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 32px;
        margin-top: 24px;
      }
      @media (max-width: 768px) {
        .detail-body {
          grid-template-columns: 1fr;
        }
      }
      .artwork-image {
        width: 100%;
        max-height: 500px;
        object-fit: contain;
        border-radius: 8px;
        background: #f5f5f5;
      }
      .no-image {
        width: 100%;
        height: 300px;
        background: #f5f5f5;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #aaa;
        border-radius: 8px;
      }
      .basic-info p {
        margin: 8px 0;
        font-size: 0.95rem;
        color: #444;
      }
      .show-details-btn {
        margin: 20px 0;
        width: 100%;
      }
      .details-accordion {
        margin-top: 8px;
      }
      .detail-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 12px;
      }
      .detail-item {
        display: flex;
        flex-direction: column;
        gap: 2px;
      }
      .label {
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        color: #888;
        font-weight: 600;
      }
      .value {
        font-size: 0.95rem;
        color: #333;
      }
      .description {
        font-size: 0.9rem;
        line-height: 1.6;
        color: #555;
      }
    `,
  ],
})
export class DetailComponent implements OnInit {
  artwork: Artwork | null = null;
  loading = true;
  showDetails = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    public artworkService: ArtworkService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.artworkService.getArtworkById(id).subscribe({
      next: (response) => {
        this.artwork = response.data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }

  goBack(): void {
    this.router.navigate(['/home']);
  }

  onImgError(event: Event): void {
    (event.target as HTMLImageElement).style.display = 'none';
  }
}
