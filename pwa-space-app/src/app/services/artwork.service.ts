import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ArtworkListResponse, ArtworkDetailResponse } from '../models/artwork.model';

@Injectable({ providedIn: 'root' })
export class ArtworkService {
  private readonly API_BASE = 'https://api.artic.edu/api/v1';
  private readonly LIST_FIELDS =
    'id,title,artist_display,date_display,image_id,medium_display';
  private readonly DETAIL_FIELDS =
    'id,title,artist_display,date_display,image_id,medium_display,dimensions,department_title,place_of_origin,description,credit_line,style_title';

  constructor(private http: HttpClient) {}

  getArtworks(page = 1, limit = 24): Observable<ArtworkListResponse> {
    return this.http.get<ArtworkListResponse>(
      `${this.API_BASE}/artworks?page=${page}&limit=${limit}&fields=${this.LIST_FIELDS}`
    );
  }

  getArtworkById(id: number): Observable<ArtworkDetailResponse> {
    return this.http.get<ArtworkDetailResponse>(
      `${this.API_BASE}/artworks/${id}?fields=${this.DETAIL_FIELDS}`
    );
  }

  getImageUrl(imageId: string | null, size = 400): string {
    if (!imageId) return 'assets/no-image.png';
    return `https://www.artic.edu/iiif/2/${imageId}/full/${size},/0/default.jpg`;
  }
}
