export interface ContactPage {
  id: string;
  slug: string;

  hero: {
    headline: string;
    subheadline?: string;
  };

  contactMethods: {
    id: string;
    type: "phone" | "whatsapp" | "location";
    label: string;
    value: string;
    url?: string;
  }[];

  socialLinks: {
    platform: string;
    url: string;
  }[];

  map: {
    title: string;
    latitude: number;
    longitude: number;
    embedUrl: string;
    address: string;
  };

  seo: {
    metaTitle: string;
    metaDescription: string;
  };

  status?: "draft" | "published";
  createdAt?: string;
  updatedAt?: string;
}
