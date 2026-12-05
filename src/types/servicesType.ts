export interface Service {
  id: number;
  slug: string;
  nameId: string;
  nameEn: string;
  summaryId: string;        // short seo description
  summaryEn: string;
  descriptionId: string;    // full content
  descriptionEn: string;
  createdAt?: string;
  updatedAt?: string;
}

// Quick action dashboard account
export interface DashboardQuickAction {
  id: number;
  slug: string;
  labelId: string;        // yang ditampilkan di grid
  labelEn: string;
  category: "SERVICE" | "ASSISTANCE" | "DINING";
  isActive: boolean;
  createdAt?: string;
}
