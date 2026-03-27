export interface Testimonial {
  id: string;
  slug: string;
  authorName: string;
  authorRole?: string;
  content: string;
  summary: string;          // short SEO snippet
  rating?: number;          // optional (1–5)
  status?: "draft" | "published";
  createdAt?: string;
  updatedAt?: string;
}
