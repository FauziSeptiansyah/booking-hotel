export interface BrandStory {
  id: string;
  slug: string;

  hero: {
    headline: string;
    subheadline?: string;
    description: string;
  };

  milestones: {
    id: string;
    year: number;
    title: string;
    description: string;
  }[];

  archive: {
    referenceCode: string;
    collectionName: string;
    media: {
      url: string;
      alt: string;
    };
  };

  founderQuote: {
    quote: string;
    authorName: string;
    authorTitle?: string;
    year?: number;
    summary: string;
  };

  callToAction: {
    headline: string;
    description?: string;
    button: {
      label: string;
      url: string;
    };
  };

  seo: {
    metaTitle: string;
    metaDescription: string;
  };

  status?: "draft" | "published";
  createdAt?: string;
  updatedAt?: string;
}
