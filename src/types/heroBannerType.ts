export interface Media {
  url: string;          // sekarang string URL
  altId: string;        // SEO & accessibility
  altEn: string;
}

export interface HeroBanner {
  id: number;
  eyebrowId: string;
  eyebrowEn: string;
  titleId: string;
  titleEn: string;
  image: Media;
  createdAt?: string;
  updatedAt?: string;
}
