export interface Promotion {
  id: number;
  slug: string;
  name: string;
  headline: string;
  summary: string;          // short seo preview
  description: string;      // long content
  callToAction: {
    label: string;
    url: string;
  };
  discountPercentage?: number;
  startDate?: string;
  endDate?: string;
  status?: "draft" | "published";
  createdAt?: string;
  updatedAt?: string;
}
