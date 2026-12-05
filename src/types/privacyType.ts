export interface PrivacyPolicySection {
  id: string; // uuid
  slug: string;
  title_id: string;
  title_en: string;
  content_id: string;
  content_en: string;
  sort_order: number;
  is_active: boolean;
}

export interface PrivacyPolicyEntity {
  id: string; // uuid
  slug: string;

  title_id: string;
  title_en: string;
  meta_title_id: string;
  meta_title_en: string;
  meta_description_id: string;
  meta_description_en: string;

  version: string;
  effective_date: string;
  last_updated: string;

  is_active: boolean;

  sections: PrivacyPolicySection[];
}
