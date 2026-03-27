export interface PrivacyPolicySection {
  id: string; // uuid
  slug: string;
  title: string;
  content: string;
  sort_order: number;
  is_active: boolean;
}

export interface PrivacyPolicyEntity {
  id: string; // uuid
  slug: string;

  title: string;
  meta_title: string;
  meta_description: string;

  version: string;
  effective_date: string;
  last_updated: string;

  is_active: boolean;

  sections: PrivacyPolicySection[];
}
