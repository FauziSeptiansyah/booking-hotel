export interface BrandStory {
  id: string;
  slug: string;

  hero: {
    headlineId: string;
    headlineEn: string;
    subheadlineId?: string;
    subheadlineEn?: string;
    descriptionId: string;
    descriptionEn: string;
  };

  milestones: {
    id: string;
    year: number;
    titleId: string;
    titleEn: string;
    descriptionId: string;
    descriptionEn: string;
  }[];

  archive: {
    referenceCode: string;
    collectionNameId: string;
    collectionNameEn: string;
    media: {
      url: string;
      altId: string;
      altEn: string;
    };
  };

  founderQuote: {
    quoteId: string;
    quoteEn: string;
    authorName: string;
    authorTitleId?: string;
    authorTitleEn?: string;
    year?: number;
    summaryId: string;
    summaryEn: string;
  };

  callToAction: {
    headlineId: string;
    headlineEn: string;
    descriptionId?: string;
    descriptionEn?: string;
    button: {
      labelId: string;
      labelEn: string;
      url: string;
    };
  };

  seo: {
    metaTitleId: string;
    metaTitleEn: string;
    metaDescriptionId: string;
    metaDescriptionEn: string;
  };

  status?: "draft" | "published";
  createdAt?: string;
  updatedAt?: string;
}
