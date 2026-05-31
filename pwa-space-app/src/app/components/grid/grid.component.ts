import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { Artwork } from '../../models/artwork.model';

@Component({
  selector: 'app-grid',
  standalone: true,
  imports: [CommonModule, MatTableModule],
  template: `
    <table mat-table [dataSource]="artworks" class="artwork-table">
      <ng-container matColumnDef="image">
        <th mat-header-cell *matHeaderCellDef>Image</th>
        <td mat-cell *matCellDef="let artwork">
          <img
            [src]="getImageUrl(artwork.image_id)"
            [alt]="artwork.title"
            class="table-img"
          />
        </td>
      </ng-container>

      <ng-container matColumnDef="title">
        <th mat-header-cell *matHeaderCellDef>Title</th>
        <td mat-cell *matCellDef="let artwork">{{ artwork.title }}</td>
      </ng-container>

      <ng-container matColumnDef="artist">
        <th mat-header-cell *matHeaderCellDef>Artist</th>
        <td mat-cell *matCellDef="let artwork">{{ artwork.artist_display }}</td>
      </ng-container>

      <ng-container matColumnDef="date">
        <th mat-header-cell *matHeaderCellDef>Date</th>
        <td mat-cell *matCellDef="let artwork">{{ artwork.date_display }}</td>
      </ng-container>

      <ng-container matColumnDef="medium">
        <th mat-header-cell *matHeaderCellDef>Medium</th>
        <td mat-cell *matCellDef="let artwork">{{ artwork.medium_display }}</td>
      </ng-container>

      <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
      <tr
        mat-row
        *matRowDef="let row; columns: displayedColumns"
        class="table-row"
        (click)="select.emit(row.id)"
      ></tr>
    </table>
  `,
  styles: [
    `
      .artwork-table {
        width: 100%;
      }
      .table-img {
        width: 60px;
        height: 60px;
        object-fit: cover;
        border-radius: 4px;
      }
      .table-row {
        cursor: pointer;
        transition: background 0.15s;
      }
      .table-row:hover {
        background: rgba(63, 81, 181, 0.06);
      }
      td.mat-cell {
        padding: 8px 12px;
        max-width: 240px;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
    `,
  ],
})
export class GridComponent {
  @Input() artworks: Artwork[] = [];
  @Output() select = new EventEmitter<number>();

  displayedColumns = ['image', 'title', 'artist', 'date', 'medium'];

  getImageUrl(imageId: string | null): string {
    if (!imageId) return 'assets/no-image.png';
    return `https://www.artic.edu/iiif/2/${imageId}/full/60,/0/default.jpg`;
  }
}
