export interface Media {
  url: string;          // sekarang string URL
  alt: string;          // SEO & accessibility
}

export interface HeroBanner {
  id: number;
  eyebrow: string;
  title: string;
  image: Media;
  createdAt?: string;
  updatedAt?: string;
}