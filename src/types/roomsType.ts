// ================= COMMON =================

export interface Media {
  url: string;
  alt: string;
}

export type RoomType = "master" | "villa" | "private";

// ================= AMENITY =================

export interface Amenity {
  title: string;
  description: string;
}

// ================= ROOM =================

export interface Room {
  id: number;
  slug: string;
  name: string;
  type: RoomType;
  price: number;              // in IDR (integer)
  sizeSqm: number;            // numeric for filtering
  maxGuests: number;          // numeric
  totalBookings: number;      // numeric for popularity
  summary: string;            // short seo-friendly intro
  description: string;        // long content
  highlightQuote: string;
  amenities: Amenity[];
  gallery: Media[];
  createdAt?: string;
  updatedAt?: string;
}
