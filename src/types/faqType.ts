export interface FaqEntity {
  id: number; 
  slug: string; // for SEO & routing
  question: string;
  answer: string;

  meta_title: string;
  meta_description: string;

  sort_order: number;
  is_active: boolean;

  created_at: string;
  updated_at: string;
}