export interface Artwork {
  id: number;
  image_id: string;
  title: string;
}

export interface APIResponse {
  data: Artwork[];
}

export interface PairedImage {
  id: number;
  image: string;
}
