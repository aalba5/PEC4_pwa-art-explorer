export interface Artwork {
  id: number;
  title: string;
  artist_display: string;
  date_display: string;
  image_id: string | null;
  medium_display: string;
  dimensions?: string;
  department_title?: string;
  place_of_origin?: string;
  description?: string | null;
  credit_line?: string;
  style_title?: string;
}

export interface ArtworkListResponse {
  data: Artwork[];
  pagination: {
    total: number;
    limit: number;
    offset: number;
    total_pages: number;
    current_page: number;
  };
}

export interface ArtworkDetailResponse {
  data: Artwork;
}
