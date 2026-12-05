export interface ContactPage {
  id: string;
  slug: string;

  hero: {
    headlineId: string;
    headlineEn: string;
    subheadlineId?: string;
    subheadlineEn?: string;
  };

  contactMethods: {
    id: string;
    type: "phone" | "whatsapp" | "location";
    labelId: string;
    labelEn: string;
    value: string;
    url?: string;
  }[];

  socialLinks: {
    platform: string;
    url: string;
  }[];

  map: {
    titleId: string;
    titleEn: string;
    latitude: number;
    longitude: number;
    embedUrl: string;
    addressId: string;
    addressEn: string;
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
