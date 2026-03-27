// Types
import {
  HeroBanner,
  Room,
  Service,
  DashboardQuickAction,
  Promotion,
  Testimonial,
  BrandStory,
  ContactPage,
  FaqEntity,
  PrivacyPolicyEntity,
  User,
  Booking,
} from "../types";


// Banner
export const heroBanner: HeroBanner = {
  id: 1,
  eyebrow: "Non-Existent Presence",
  title: "L'Éclat",
  image: {
    url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070",
    alt: "L'Éclat luxury interior hero banner",
  },
  createdAt: "2026-02-17T00:00:00.000Z",
  updatedAt: "2026-02-17T00:00:00.000Z",
};

// Rooms
export const rooms: Room[] = [
  {
    id: 1,
    slug: "royal-infinity-suite",
    name: "Royal Infinity Suite",
    type: "master",
    price: 9500000,
    sizeSqm: 120,
    maxGuests: 2,
    totalBookings: 128,
    summary:
      "A luxury ocean-facing suite in Bali featuring a private infinity pool and dedicated butler service.",
    highlightQuote:
      "A symphony between horizon and pure comfort. Here, every sunrise belongs solely to you.",
    description:
      "Located in the eastern wing of L'Éclat, the Royal Infinity Suite blends minimalist architecture with organic textures. The suite includes a temperature-controlled private infinity pool overlooking the Bali ocean.",
    amenities: [
      { title: "Private Infinity Pool", description: "Temperature-controlled saltwater infinity pool." },
      { title: "Michelin Gastronomy", description: "Private in-room chef service available upon request." },
      { title: "24/7 Personal Butler", description: "Dedicated butler ensuring seamless luxury service." },
      { title: "Vault-Level Security", description: "Biometric access system with private entrance." },
    ],
    gallery: [
      { url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074", alt: "Royal Infinity Suite private infinity pool overlooking Bali ocean" },
      { url: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=2070", alt: "Luxury bedroom interior Royal Infinity Suite" },
      { url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1780", alt: "Ocean-facing living area Royal Infinity Suite" },
    ],
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },

  {
    id: 2,
    slug: "emerald-sky-penthouse",
    name: "Emerald Sky Penthouse",
    type: "master",
    price: 15000000,
    sizeSqm: 200,
    maxGuests: 4,
    totalBookings: 84,
    summary:
      "A sky-level penthouse residence with panoramic skyline views and private rooftop lounge.",
    highlightQuote:
      "Above the city, beyond expectation — where privacy meets elevation.",
    description:
      "Perched at the highest level of L'Éclat, the Emerald Sky Penthouse offers uninterrupted skyline views, a private rooftop lounge, and custom-designed interiors curated for refined gatherings.",
    amenities: [
      { title: "Private Rooftop Lounge", description: "Exclusive rooftop terrace with panoramic city views." },
      { title: "Grand Entertainment Hall", description: "Spacious living area designed for private events." },
      { title: "Sommelier Service", description: "Curated wine selection and private tasting sessions." },
      { title: "Private Lift Access", description: "Direct biometric elevator access to the penthouse." },
    ],
    gallery: [
      { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070", alt: "Emerald Sky Penthouse rooftop lounge overlooking city skyline" },
      { url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2070", alt: "Luxury penthouse living room interior with panoramic windows" },
      { url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2070", alt: "Private dining area Emerald Sky Penthouse" },
    ],
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },

  {
    id: 3,
    slug: "obsidian-garden-villa",
    name: "Obsidian Garden Villa",
    type: "villa",
    price: 12500000,
    sizeSqm: 180,
    maxGuests: 6,
    totalBookings: 63,
    summary:
      "A secluded garden villa with private courtyard, outdoor jacuzzi, and tranquil tropical landscape.",
    highlightQuote:
      "Silence has texture here — carved in stone, wrapped in emerald serenity.",
    description:
      "The Obsidian Garden Villa is a ground-level sanctuary surrounded by curated tropical gardens. Featuring an outdoor jacuzzi, private courtyard, and indoor-outdoor living concept.",
    amenities: [
      { title: "Private Garden Courtyard", description: "Landscaped tropical garden with secluded seating." },
      { title: "Outdoor Jacuzzi", description: "Heated jacuzzi within private courtyard." },
      { title: "In-Villa Spa Ritual", description: "Personal wellness treatments available on demand." },
      { title: "Discreet Security Layer", description: "Private gated access with perimeter monitoring." },
    ],
    gallery: [
      { url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070", alt: "Obsidian Garden Villa private tropical courtyard" },
      { url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2070", alt: "Luxury villa bedroom interior Obsidian Garden Villa" },
      { url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070", alt: "Outdoor jacuzzi Obsidian Garden Villa" },
    ],
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },

  {
    id: 4,
    slug: "celestial-duplex-residence",
    name: "Celestial Duplex Residence",
    type: "private",
    price: 11000000,
    sizeSqm: 160,
    maxGuests: 4,
    totalBookings: 97,
    summary:
      "A two-level private residence with dramatic double-height ceilings and curated art interiors.",
    highlightQuote:
      "Vertical elegance designed for those who move between worlds.",
    description:
      "The Celestial Duplex Residence features double-height glass panels, floating staircases, and an art-focused interior narrative. Designed for executives seeking refined urban privacy.",
    amenities: [
      { title: "Double-Height Living Area", description: "Architectural ceiling with full-glass panels." },
      { title: "Private Art Collection", description: "Curated rotating art installations." },
      { title: "Smart Residence System", description: "Fully automated lighting, climate, and security." },
      { title: "Executive Workspace", description: "Dedicated soundproof office environment." },
    ],
    gallery: [
      { url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2070", alt: "Celestial Duplex Residence double height living room" },
      { url: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?q=80&w=2070", alt: "Luxury duplex staircase interior Celestial Residence" },
      { url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070", alt: "Executive workspace inside Celestial Duplex Residence" },
    ],
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
];

// Services
export const services: Service[] = [
  {
    id: 1,
    slug: "invisible-butler",
    name: "Invisible Butler",
    summary:
      "Discreet 24/7 luxury butler service ensuring seamless hospitality without intrusion.",
    description:
      "Invisible Butler is a private luxury hospitality service designed to anticipate every need while maintaining absolute discretion. Guests experience uninterrupted comfort with a presence that is felt but never seen.",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: 2,
    slug: "scent-design",
    name: "Scent Design",
    summary:
      "Signature fragrance curation crafted to define atmosphere and lasting memory.",
    description:
      "Scent Design is a bespoke olfactory experience curated to enhance spatial identity. Each aroma is tailored to evoke emotion, memory, and a refined sense of place.",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: 3,
    slug: "vault-security",
    name: "Vault Security",
    summary:
      "High-level identity protection and biometric security systems for complete privacy.",
    description:
      "Vault Security provides advanced biometric access control and privacy protection systems, ensuring the highest level of personal and data security for every guest.",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
];

export const dashboardQuickActions: DashboardQuickAction[] = [
  {
    id: 1,
    slug: "valet-request",
    label: "Valet Request",
    category: "ASSISTANCE",
    isActive: true,
    createdAt: "2026-02-20T00:00:00.000Z",
  },
  {
    id: 2,
    slug: "spa-booking",
    label: "Spa Booking",
    category: "SERVICE",
    isActive: true,
    createdAt: "2026-02-20T00:00:00.000Z",
  },
  {
    id: 3,
    slug: "fine-dining-reservation",
    label: "Fine Dining",
    category: "DINING",
    isActive: true,
    createdAt: "2026-02-20T00:00:00.000Z",
  },
  {
    id: 4,
    slug: "private-butler-call",
    label: "Private Butler",
    category: "ASSISTANCE",
    isActive: true,
    createdAt: "2026-02-20T00:00:00.000Z",
  },
];

// Promotion
export const promotions: Promotion[] = [
  {
    id: 1,
    slug: "ethereal-nights-winter-offer",
    name: "Ethereal Nights Winter Offer",
    headline: "The Ethereal Nights",
    summary:
      "Enjoy an exclusive 30% winter privilege on luxury stays at L'Éclat.",
    description:
      "The Ethereal Nights Winter Offer grants a 30% exclusive privilege for guests who appreciate silence, privacy, and refined luxury. Experience curated comfort within an intimate architectural sanctuary.",
    callToAction: {
      label: "Claim Privilege",
      url: "/booking",
    },
    discountPercentage: 30,
    startDate: "2026-12-01T00:00:00.000Z",
    endDate: "2027-01-31T23:59:59.000Z",
    status: "published",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
];

// Testimonials
export const testimonials: Testimonial[] = [
  {
    id: "testimonial-obsidian-resident",
    slug: "structured-dream-experience",
    authorName: "The Obsidian Resident",
    authorRole: "Private Guest",
    content:
      "Like staying inside a structured dream. L'Éclat is not a hotel — it is an aura.",
    summary:
      "A private guest describes L'Éclat as a structured dream and immersive aura experience.",
    rating: 5,
    status: "published",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: "testimonial-royal-suite-guest",
    slug: "infinity-suite-ocean-serenity",
    authorName: "Amara Laurent",
    authorRole: "Royal Infinity Suite Guest",
    content:
      "Waking up to the infinity pool merging with the ocean horizon felt surreal. Every detail was intentional, every silence meaningful.",
    summary:
      "A Royal Infinity Suite guest shares a serene ocean-facing luxury experience.",
    rating: 5,
    status: "published",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: "testimonial-wildwood-villa-family",
    slug: "forest-villa-architectural-harmony",
    authorName: "Daniel Verhoeven",
    authorRole: "Wildwood Villa Guest",
    content:
      "The villa breathes with the forest. It is rare to find architecture that respects nature this deeply while maintaining such refinement.",
    summary:
      "Guest highlights architectural harmony and immersive forest experience at Wildwood Villa.",
    rating: 5,
    status: "published",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: "testimonial-azure-manor-group",
    slug: "azure-glass-manor-grand-stay",
    authorName: "Sophia Nakamura",
    authorRole: "Azure Glass Manor Guest",
    content:
      "Hosting our private gathering at Azure Glass Manor was unforgettable. The panoramic glass walls created a living masterpiece of sky and light.",
    summary:
      "A guest recounts hosting an unforgettable private gathering at Azure Glass Manor.",
    rating: 5,
    status: "published",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: "testimonial-security-experience",
    slug: "discreet-vault-level-privacy",
    authorName: "Confidential Client",
    authorRole: "Private Executive Guest",
    content:
      "The level of discretion and biometric security provided a peace of mind I have never experienced elsewhere.",
    summary:
      "Executive guest praises the biometric security and discretion standards.",
    rating: 5,
    status: "published",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
];

// Legacy
export const brandStory: BrandStory = {
  id: "brand-story-legacy",
  slug: "our-legacy",

  hero: {
    headline: "The Legacy",
    subheadline: "Our Heritage Since 1926",
    description:
      "Founded in 1926 by the Obsidian family, L'Éclat began as a private sanctuary for thinkers, artists, and leaders of the old world.",
  },

  milestones: [
    {
      id: "milestone-1926",
      year: 1926,
      title: "The Foundation",
      description:
        "Originally established as a private manor in the French Riviera, becoming a symbol of architectural avant-garde.",
    },
    {
      id: "milestone-1960",
      year: 1960,
      title: "Global Expansion",
      description:
        "Expansion into New York with a landmark skyscraper residence blending industrial strength with European refinement.",
    },
    {
      id: "milestone-2026",
      year: 2026,
      title: "The Modern Era",
      description:
        "Redefining modern luxury through digital excellence, sustainable craftsmanship, and elevated privacy standards.",
    },
  ],

  archive: {
    referenceCode: "0882",
    collectionName: "Archival Collection — Obsidian Vault",
    media: {
      url: "https://images.unsplash.com/photo-1551133990-7eee22ad75c5?q=80&w=2000",
      alt: "Historic architectural archive from Obsidian Vault collection",
    },
  },

  founderQuote: {
    quote:
      "Luxury is not about possession, but about the preservation of one's essence within the flow of time.",
    authorName: "A. Obsidian",
    authorTitle: "Founder",
    year: 1926,
    summary:
      "A defining philosophy of luxury articulated by founder A. Obsidian in 1926.",
  },

  callToAction: {
    headline: "Become Part of the Future Heritage",
    description:
      "Join a lineage of visionaries who define modern luxury living.",
    button: {
      label: "Explore Residences",
      url: "/residences",
    },
  },

  seo: {
    metaTitle: "Our Legacy — L'Éclat Heritage Since 1926",
    metaDescription:
      "Discover the heritage of L'Éclat, founded in 1926, redefining architectural luxury and private residency excellence.",
  },

  status: "published",
  createdAt: "2026-02-17T00:00:00.000Z",
  updatedAt: "2026-02-17T00:00:00.000Z",
};

// Contact
export const contactPage: ContactPage = {
  id: "contact-page-main",
  slug: "contact",

  hero: {
    headline: "Reach L'Éclat",
    subheadline: "The Concierge",
  },

  contactMethods: [
    {
      id: "contact-phone-primary",
      type: "phone",
      label: "Primary Phone",
      value: "+62 21 7890 1234",
      url: "tel:+622178901234",
    },
    {
      id: "contact-whatsapp-concierge",
      type: "whatsapp",
      label: "WhatsApp Concierge",
      value: "+62 812 3456 7890",
      url: "https://wa.me/6281234567890",
    },
    {
      id: "contact-location-scbd",
      type: "location",
      label: "Residence Location",
      value: "SCBD Lot 28, Jakarta, Indonesia",
    },
  ],

  socialLinks: [
    {
      platform: "Instagram",
      url: "https://instagram.com/leclat",
    },
    {
      platform: "X",
      url: "https://x.com/leclat",
    },
    {
      platform: "Facebook",
      url: "https://facebook.com/leclat",
    },
  ],

  map: {
    title: "SCBD Residence Location",
    latitude: -6.2272546,
    longitude: 106.8072314,
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.275824985233!2d106.80723147573138!3d-6.227254560986062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f15049383921%3A0xe54e179116e036e4!2sSCBD!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid",
    address: "SCBD Lot 28, Jakarta, Indonesia",
  },

  seo: {
    metaTitle: "Contact L'Éclat Concierge | Private Luxury Residence Jakarta",
    metaDescription:
      "Contact L'Éclat private concierge in Jakarta. Reach our luxury residence via phone, WhatsApp, or visit our SCBD location.",
  },

  status: "published",
  createdAt: "2026-02-17T00:00:00.000Z",
  updatedAt: "2026-02-17T00:00:00.000Z",
};

// FAQ
export const faq_entities: FaqEntity[] = [
  {
    id: 1,
    slug: "how-to-secure-private-residence",
    question: "How to secure a private luxury residence at L'Éclat?",
    answer:
      "To secure a private residence at L'Éclat, guests must complete a verified membership process. After approval, reservations can be managed through the private resident dashboard.",

    meta_title:
      "How to Secure a Private Luxury Residence | L'Éclat Official FAQ",
    meta_description:
      "Learn how to secure a private luxury residence at L'Éclat, including membership verification and exclusive booking procedures.",

    sort_order: 1,
    is_active: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  },
  {
    id: 2,
    slug: "what-is-included-in-concierge-service",
    question: "What is included in the 24/7 concierge service?",
    answer:
      "Our 24/7 concierge service includes private jet charters, chauffeur services, bespoke in-room dining, event planning, and professional security arrangements.",

    meta_title: "24/7 Concierge Services at L'Éclat | Luxury Lifestyle Support",
    meta_description:
      "Discover what is included in L'Éclat's 24/7 concierge service, from private aviation arrangements to personal security and bespoke dining.",

    sort_order: 2,
    is_active: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  },
  {
    id: 3,
    slug: "are-luxury-residences-pet-friendly",
    question: "Are L'Éclat luxury residences pet-friendly?",
    answer:
      "Yes. Selected residences provide dedicated pet suites and grooming services. Guests are advised to inform the concierge at least 48 hours prior to arrival.",

    meta_title: "Are Luxury Residences Pet-Friendly? | L'Éclat FAQ",
    meta_description:
      "Find out whether L'Éclat luxury residences accommodate pets and what premium services are available for companion animals.",

    sort_order: 3,
    is_active: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  },
  {
    id: 4,
    slug: "can-i-host-private-events-in-luxury-suite",
    question: "Can I host private events in a luxury suite or penthouse?",
    answer:
      "Selected penthouses and manor residences are equipped to host private events for up to 50 guests. Our in-house event team ensures total discretion and operational excellence.",

    meta_title: "Hosting Private Events in Luxury Suites | L'Éclat Residences",
    meta_description:
      "Learn about hosting exclusive private events inside L'Éclat penthouses and manor residences with full concierge and event management support.",

    sort_order: 4,
    is_active: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  },
];

// Privacy
export const privacy_policy: PrivacyPolicyEntity = {
  id: "pp-2026-001",
  slug: "privacy-policy",

  title: "Privacy Policy",
  meta_title: "Privacy Policy | L'Éclat Residence Official Legal Statement",
  meta_description:
    "Read the official privacy policy of L'Éclat Residence, including data collection practices, confidentiality standards, and digital security measures.",

  version: "1.0.0",
  effective_date: "2026-02-14T00:00:00Z",
  last_updated: "2026-02-14T00:00:00Z",

  is_active: true,

  sections: [
    {
      id: "pp-sec-001",
      slug: "data-collection",
      title: "Data Collection",
      content:
        "At L'Éclat Residence, privacy is not a feature; it is our foundation. We collect only the information strictly necessary to deliver a seamless, secure, and ultra-private concierge experience. This may include identity verification data, booking preferences, and secure communication details.",
      sort_order: 1,
      is_active: true,
    },
    {
      id: "pp-sec-002",
      slug: "confidentiality",
      title: "Confidentiality",
      content:
        "All guest information is treated with absolute confidentiality. No third-party access is granted without explicit legal obligation. Residency records, booking details, and personal preferences remain entirely private and protected.",
      sort_order: 2,
      is_active: true,
    },
    {
      id: "pp-sec-003",
      slug: "digital-security",
      title: "Digital Security",
      content:
        "We utilize enterprise-grade encryption protocols and continuous monitoring to safeguard personal data. Access to digital systems is restricted, logged, and audited to ensure complete data integrity and protection.",
      sort_order: 3,
      is_active: true,
    },
    {
      id: "pp-sec-004",
      slug: "trust-guarantee",
      title: "Trust Guarantee",
      content:
        "For legal inquiries or further clarification regarding this policy, residents may contact our private legal department through their designated concierge channel.",
      sort_order: 4,
      is_active: true,
    },
  ],
};

// User
export const users: User[] = [
  {
    id: "8f3c9b2a-1e44-4f9b-9b2f-2d5f6a1c7e11",
    name: "Fauzi Septiansyah",
    email: "fauzi@leclat.com",
    passwordHash:
      "$2b$10$7QJ6kXwZ7Jm3k9dM3uK3aO8lCzWk7dQYxFv2nO9bPq1LrT8sV0xYy",
    profileImage:
      "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=2070",
    role: "USER",
    isActive: true,
    createdAt: "2025-01-10T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];

// Booking
export const bookings: Booking[] = [
  {
    id: "book_99281",
    bookingCode: "LX-99281",
    userId: "usr_001",
    roomId: 1,
    checkIn: "2026-02-14",
    checkOut: "2026-02-16",
    guestCount: 2,
    totalPrice: 19000000,
    status: "CONFIRMED",
    paymentStatus: "PAID",
    cancellationDeadline: "2026-02-10",
    createdAt: "2026-01-20T00:00:00.000Z",
    updatedAt: "2026-01-20T00:00:00.000Z",
  },

  {
    id: "book_88421",
    bookingCode: "LX-88421",
    userId: "usr_001",
    roomId: 2,
    checkIn: "2025-10-12",
    checkOut: "2025-10-15",
    guestCount: 4,
    totalPrice: 45000000,
    status: "COMPLETED",
    paymentStatus: "PAID",
    createdAt: "2025-09-01T00:00:00.000Z",
    updatedAt: "2025-10-15T00:00:00.000Z",
  },

  {
    id: "book_77112",
    bookingCode: "LX-77112",
    userId: "usr_001",
    roomId: 3,
    checkIn: "2025-08-04",
    checkOut: "2025-08-08",
    guestCount: 6,
    totalPrice: 50000000,
    status: "COMPLETED",
    paymentStatus: "PAID",
    createdAt: "2025-07-15T00:00:00.000Z",
    updatedAt: "2025-08-08T00:00:00.000Z",
  },

  {
    id: "book_66002",
    bookingCode: "LX-66002",
    userId: "usr_001",
    roomId: 4,
    checkIn: "2025-05-02",
    checkOut: "2025-05-05",
    guestCount: 4,
    totalPrice: 33000000,
    status: "CANCELLED",
    paymentStatus: "REFUNDED",
    createdAt: "2025-04-15T00:00:00.000Z",
    updatedAt: "2025-05-02T00:00:00.000Z",
  },
];