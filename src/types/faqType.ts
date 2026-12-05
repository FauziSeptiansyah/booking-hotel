export interface FaqEntity {
  id: number;
  slug: string; // for SEO & routing
  question_id: string;
  question_en: string;
  answer_id: string;
  answer_en: string;

  meta_title_id: string;
  meta_title_en: string;
  meta_description_id: string;
  meta_description_en: string;

  sort_order: number;
  is_active: boolean;

  created_at: string;
  updated_at: string;
}
