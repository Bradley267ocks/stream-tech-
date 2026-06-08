
export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  details: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: 'Air Conditioning' | 'Refrigeration' | 'Ventilation' | 'Installations';
}
