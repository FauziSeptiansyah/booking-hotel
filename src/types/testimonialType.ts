export interface Testimonial {
  id: string;
  slug: string;
  authorName: string;
  authorRoleId?: string;
  authorRoleEn?: string;
  contentId: string;
  contentEn: string;
  summaryId: string;          // short SEO snippet
  summaryEn: string;
  rating?: number;          // optional (1–5)
  status?: "draft" | "published";
  createdAt?: string;
  updatedAt?: string;
}
