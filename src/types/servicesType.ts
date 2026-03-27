export interface Service {
  id: number;
  slug: string;
  name: string;
  summary: string;        // short seo description
  description: string;    // full content
  createdAt?: string;
  updatedAt?: string;
}

// Quick action dashboard account
export interface DashboardQuickAction {
  id: number;
  slug: string;
  label: string;        // yang ditampilkan di grid
  category: "SERVICE" | "ASSISTANCE" | "DINING";
  isActive: boolean;
  createdAt?: string;
}
