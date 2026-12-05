// ================= COMMON =================

export interface Media {
  url: string;
  altId: string;
  altEn: string;
}

export type RoomType = "master" | "villa" | "private";

// ================= AMENITY =================

export interface Amenity {
  titleId: string;
  titleEn: string;
  descriptionId: string;
  descriptionEn: string;
}

// ================= ROOM =================

export interface Room {
  id: number;
  slug: string;
  nameId: string;
  nameEn: string;
  type: RoomType;
  price: number;              // in IDR (integer)
  sizeSqm: number;            // numeric for filtering
  maxGuests: number;          // numeric
  totalBookings: number;      // numeric for popularity
  summaryId: string;          // short seo-friendly intro
  summaryEn: string;
  descriptionId: string;      // long content
  descriptionEn: string;
  highlightQuoteId: string;
  highlightQuoteEn: string;
  amenities: Amenity[];
  gallery: Media[];
  createdAt?: string;
  updatedAt?: string;
}
