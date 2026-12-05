export interface Promotion {
  id: number;
  slug: string;
  nameId: string;
  nameEn: string;
  headlineId: string;
  headlineEn: string;
  summaryId: string;          // short seo preview
  summaryEn: string;
  descriptionId: string;      // long content
  descriptionEn: string;
  callToAction: {
    labelId: string;
    labelEn: string;
    url: string;
  };
  discountPercentage?: number;
  startDate?: string;
  endDate?: string;
  status?: "draft" | "published";
  createdAt?: string;
  updatedAt?: string;
}
