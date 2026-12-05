// Seed data — sumber tunggal untuk mengisi local-db saat pertama kali dijalankan.
// Menggantikan src/data/data.ts (statis, langsung dipakai di JSX) sebagai bahan
// inisialisasi database lokal (localStorage) yang bisa dibaca/ditulis lewat
// src/features/*/api/*.api.ts.
//
// Perbaikan dari data.ts lama:
// - `bookings[].userId` sekarang cocok dengan `users[].id` (dulu selalu "usr_001"
//   sedangkan users[].id berupa UUID, jadi dashboard akun selalu kosong).
// - Satu sumber data user (dulu ada dua: data.ts#users vs data/users.ts#users).
// - Tambah akun ADMIN demo untuk panel admin cms-booking-hotel.
// - Password demo di-hash SHA-256 sungguhan (lihat src/lib/local-db.ts#hashPassword),
//   bukan lagi dibandingkan ke string hardcoded "123456".
// - Semua konten marketing (rooms, promotions, testimonials, dst.) sekarang
//   dwibahasa (field `...Id` / `...En`), dipilih lewat src/lib/locale.helper.ts#pickLocale
//   sesuai bahasa aktif dari LanguageContext. Nama brand/suite/proper noun sengaja
//   dibiarkan sama di kedua bahasa (mis. "Royal Infinity Suite").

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
  Voucher,
} from "../types";

export const DEMO_USER_EMAIL = "fauzi@leclat.com";
export const DEMO_USER_PASSWORD = "Password123!";
export const DEMO_ADMIN_EMAIL = "admin@leclat.com";
export const DEMO_ADMIN_PASSWORD = "Admin123!";

const DEMO_USER_ID = "8f3c9b2a-1e44-4f9b-9b2f-2d5f6a1c7e11";
const DEMO_ADMIN_ID = "a1d0c6e8-3f5b-4a2d-9c1e-7b8f2d4e6c90";

export const seedHeroBanner: HeroBanner = {
  id: 1,
  eyebrowEn: "Non-Existent Presence",
  eyebrowId: "Kehadiran yang Tak Kasat Mata",
  titleEn: "L'Éclat",
  titleId: "L'Éclat",
  image: {
    url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=2070",
    altEn: "L'Éclat luxury interior hero banner",
    altId: "Banner utama interior mewah L'Éclat",
  },
  createdAt: "2026-02-17T00:00:00.000Z",
  updatedAt: "2026-02-17T00:00:00.000Z",
};

export const seedRooms: Room[] = [
  {
    id: 1,
    slug: "royal-infinity-suite",
    nameEn: "Royal Infinity Suite",
    nameId: "Royal Infinity Suite",
    type: "master",
    price: 9500000,
    sizeSqm: 120,
    maxGuests: 2,
    totalBookings: 128,
    summaryEn:
      "A luxury ocean-facing suite in Bali featuring a private infinity pool and dedicated butler service.",
    summaryId:
      "Suite mewah menghadap laut di Bali dengan kolam infinity pribadi dan layanan butler khusus.",
    highlightQuoteEn:
      "A symphony between horizon and pure comfort. Here, every sunrise belongs solely to you.",
    highlightQuoteId:
      "Simfoni antara cakrawala dan kenyamanan murni. Di sini, setiap matahari terbit menjadi milik Anda seutuhnya.",
    descriptionEn:
      "Located in the eastern wing of L'Éclat, the Royal Infinity Suite blends minimalist architecture with organic textures. The suite includes a temperature-controlled private infinity pool overlooking the Bali ocean.",
    descriptionId:
      "Terletak di sayap timur L'Éclat, Royal Infinity Suite memadukan arsitektur minimalis dengan tekstur alami. Suite ini dilengkapi kolam infinity pribadi bersuhu terkendali yang menghadap langsung ke laut Bali.",
    amenities: [
      { titleEn: "Private Infinity Pool", titleId: "Kolam Infinity Pribadi", descriptionEn: "Temperature-controlled saltwater infinity pool.", descriptionId: "Kolam infinity air asin dengan suhu yang dapat diatur." },
      { titleEn: "Michelin Gastronomy", titleId: "Gastronomi Bintang Michelin", descriptionEn: "Private in-room chef service available upon request.", descriptionId: "Layanan chef pribadi di dalam kamar tersedia atas permintaan." },
      { titleEn: "24/7 Personal Butler", titleId: "Butler Pribadi 24/7", descriptionEn: "Dedicated butler ensuring seamless luxury service.", descriptionId: "Butler khusus yang memastikan layanan mewah tanpa hambatan." },
      { titleEn: "Vault-Level Security", titleId: "Keamanan Setara Brankas", descriptionEn: "Biometric access system with private entrance.", descriptionId: "Sistem akses biometrik dengan pintu masuk pribadi." },
    ],
    gallery: [
      { url: "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=2074", altEn: "Royal Infinity Suite private infinity pool overlooking Bali ocean", altId: "Kolam infinity pribadi Royal Infinity Suite menghadap laut Bali" },
      { url: "https://images.unsplash.com/photo-1584132967334-10e028bd69f7?q=80&w=2070", altEn: "Luxury bedroom interior Royal Infinity Suite", altId: "Interior kamar tidur mewah Royal Infinity Suite" },
      { url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1780", altEn: "Ocean-facing living area Royal Infinity Suite", altId: "Ruang tamu menghadap laut Royal Infinity Suite" },
    ],
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: 2,
    slug: "emerald-sky-penthouse",
    nameEn: "Emerald Sky Penthouse",
    nameId: "Emerald Sky Penthouse",
    type: "master",
    price: 15000000,
    sizeSqm: 200,
    maxGuests: 4,
    totalBookings: 84,
    summaryEn:
      "A sky-level penthouse residence with panoramic skyline views and private rooftop lounge.",
    summaryId:
      "Hunian penthouse tingkat tinggi dengan pemandangan panorama kota dan rooftop lounge pribadi.",
    highlightQuoteEn:
      "Above the city, beyond expectation — where privacy meets elevation.",
    highlightQuoteId:
      "Di atas kota, melampaui ekspektasi — tempat privasi bertemu ketinggian.",
    descriptionEn:
      "Perched at the highest level of L'Éclat, the Emerald Sky Penthouse offers uninterrupted skyline views, a private rooftop lounge, and custom-designed interiors curated for refined gatherings.",
    descriptionId:
      "Berada di lantai tertinggi L'Éclat, Emerald Sky Penthouse menawarkan pemandangan kota tanpa halangan, rooftop lounge pribadi, dan interior yang dirancang khusus untuk pertemuan-pertemuan eksklusif.",
    amenities: [
      { titleEn: "Private Rooftop Lounge", titleId: "Rooftop Lounge Pribadi", descriptionEn: "Exclusive rooftop terrace with panoramic city views.", descriptionId: "Teras rooftop eksklusif dengan pemandangan kota secara panorama." },
      { titleEn: "Grand Entertainment Hall", titleId: "Aula Hiburan Utama", descriptionEn: "Spacious living area designed for private events.", descriptionId: "Ruang tamu luas yang dirancang untuk acara privat." },
      { titleEn: "Sommelier Service", titleId: "Layanan Sommelier", descriptionEn: "Curated wine selection and private tasting sessions.", descriptionId: "Pilihan wine kurasi dan sesi pencicipan pribadi." },
      { titleEn: "Private Lift Access", titleId: "Akses Lift Pribadi", descriptionEn: "Direct biometric elevator access to the penthouse.", descriptionId: "Akses lift biometrik langsung menuju penthouse." },
    ],
    gallery: [
      { url: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070", altEn: "Emerald Sky Penthouse rooftop lounge overlooking city skyline", altId: "Rooftop lounge Emerald Sky Penthouse menghadap panorama kota" },
      { url: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2070", altEn: "Luxury penthouse living room interior with panoramic windows", altId: "Interior ruang tamu penthouse mewah dengan jendela panorama" },
      { url: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?q=80&w=2070", altEn: "Private dining area Emerald Sky Penthouse", altId: "Area makan pribadi Emerald Sky Penthouse" },
    ],
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: 3,
    slug: "obsidian-garden-villa",
    nameEn: "Obsidian Garden Villa",
    nameId: "Obsidian Garden Villa",
    type: "villa",
    price: 12500000,
    sizeSqm: 180,
    maxGuests: 6,
    totalBookings: 63,
    summaryEn:
      "A secluded garden villa with private courtyard, outdoor jacuzzi, and tranquil tropical landscape.",
    summaryId:
      "Villa taman tersembunyi dengan halaman pribadi, jacuzzi luar ruangan, dan lanskap tropis yang tenang.",
    highlightQuoteEn:
      "Silence has texture here — carved in stone, wrapped in emerald serenity.",
    highlightQuoteId:
      "Keheningan memiliki tekstur di sini — terpahat dalam batu, terbalut ketenangan zamrud.",
    descriptionEn:
      "The Obsidian Garden Villa is a ground-level sanctuary surrounded by curated tropical gardens. Featuring an outdoor jacuzzi, private courtyard, and indoor-outdoor living concept.",
    descriptionId:
      "Obsidian Garden Villa adalah sanctuary di lantai dasar yang dikelilingi taman tropis yang tertata. Dilengkapi jacuzzi luar ruangan, halaman pribadi, dan konsep hidup indoor-outdoor.",
    amenities: [
      { titleEn: "Private Garden Courtyard", titleId: "Halaman Taman Pribadi", descriptionEn: "Landscaped tropical garden with secluded seating.", descriptionId: "Taman tropis tertata dengan area duduk yang tersembunyi." },
      { titleEn: "Outdoor Jacuzzi", titleId: "Jacuzzi Luar Ruangan", descriptionEn: "Heated jacuzzi within private courtyard.", descriptionId: "Jacuzzi berpemanas di dalam halaman pribadi." },
      { titleEn: "In-Villa Spa Ritual", titleId: "Ritual Spa di Dalam Villa", descriptionEn: "Personal wellness treatments available on demand.", descriptionId: "Perawatan kesehatan pribadi tersedia sesuai permintaan." },
      { titleEn: "Discreet Security Layer", titleId: "Lapisan Keamanan Tersembunyi", descriptionEn: "Private gated access with perimeter monitoring.", descriptionId: "Akses gerbang pribadi dengan pemantauan area sekeliling." },
    ],
    gallery: [
      { url: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?q=80&w=2070", altEn: "Obsidian Garden Villa private tropical courtyard", altId: "Halaman tropis pribadi Obsidian Garden Villa" },
      { url: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2070", altEn: "Luxury villa bedroom interior Obsidian Garden Villa", altId: "Interior kamar tidur mewah Obsidian Garden Villa" },
      { url: "https://images.unsplash.com/photo-1613977257363-707ba9348227?q=80&w=2070", altEn: "Outdoor jacuzzi Obsidian Garden Villa", altId: "Jacuzzi luar ruangan Obsidian Garden Villa" },
    ],
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: 4,
    slug: "celestial-duplex-residence",
    nameEn: "Celestial Duplex Residence",
    nameId: "Celestial Duplex Residence",
    type: "private",
    price: 11000000,
    sizeSqm: 160,
    maxGuests: 4,
    totalBookings: 97,
    summaryEn:
      "A two-level private residence with dramatic double-height ceilings and curated art interiors.",
    summaryId:
      "Hunian pribadi dua lantai dengan langit-langit tinggi yang dramatis dan interior seni yang terkurasi.",
    highlightQuoteEn:
      "Vertical elegance designed for those who move between worlds.",
    highlightQuoteId:
      "Keanggunan vertikal yang dirancang bagi mereka yang bergerak di antara dunia.",
    descriptionEn:
      "The Celestial Duplex Residence features double-height glass panels, floating staircases, and an art-focused interior narrative. Designed for executives seeking refined urban privacy.",
    descriptionId:
      "Celestial Duplex Residence menghadirkan panel kaca berlangit-langit ganda, tangga melayang, dan narasi interior yang berfokus pada seni. Dirancang untuk para eksekutif yang mencari privasi urban yang elegan.",
    amenities: [
      { titleEn: "Double-Height Living Area", titleId: "Ruang Tamu Berlangit-langit Ganda", descriptionEn: "Architectural ceiling with full-glass panels.", descriptionId: "Langit-langit arsitektural dengan panel kaca penuh." },
      { titleEn: "Private Art Collection", titleId: "Koleksi Seni Pribadi", descriptionEn: "Curated rotating art installations.", descriptionId: "Instalasi seni terkurasi yang berganti secara berkala." },
      { titleEn: "Smart Residence System", titleId: "Sistem Hunian Pintar", descriptionEn: "Fully automated lighting, climate, and security.", descriptionId: "Pencahayaan, suhu, dan keamanan yang terotomatisasi penuh." },
      { titleEn: "Executive Workspace", titleId: "Ruang Kerja Eksekutif", descriptionEn: "Dedicated soundproof office environment.", descriptionId: "Lingkungan kantor kedap suara yang didedikasikan khusus." },
    ],
    gallery: [
      { url: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=2070", altEn: "Celestial Duplex Residence double height living room", altId: "Ruang tamu berlangit-langit ganda Celestial Duplex Residence" },
      { url: "https://images.unsplash.com/photo-1600585152915-d208bec867a1?q=80&w=2070", altEn: "Luxury duplex staircase interior Celestial Residence", altId: "Interior tangga duplex mewah Celestial Residence" },
      { url: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070", altEn: "Executive workspace inside Celestial Duplex Residence", altId: "Ruang kerja eksekutif di dalam Celestial Duplex Residence" },
    ],
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
];

export const seedServices: Service[] = [
  {
    id: 1,
    slug: "invisible-butler",
    nameEn: "Invisible Butler",
    nameId: "Invisible Butler",
    summaryEn: "Discreet 24/7 luxury butler service ensuring seamless hospitality without intrusion.",
    summaryId: "Layanan butler mewah 24/7 yang diskret, memastikan keramahtamahan tanpa hambatan dan tanpa mengganggu.",
    descriptionEn:
      "Invisible Butler is a private luxury hospitality service designed to anticipate every need while maintaining absolute discretion. Guests experience uninterrupted comfort with a presence that is felt but never seen.",
    descriptionId:
      "Invisible Butler adalah layanan keramahtamahan mewah pribadi yang dirancang untuk mengantisipasi setiap kebutuhan sambil menjaga kerahasiaan penuh. Tamu merasakan kenyamanan tanpa gangguan dengan kehadiran yang terasa namun tak terlihat.",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: 2,
    slug: "scent-design",
    nameEn: "Scent Design",
    nameId: "Scent Design",
    summaryEn: "Signature fragrance curation crafted to define atmosphere and lasting memory.",
    summaryId: "Kurasi aroma khas yang dirancang untuk membentuk suasana dan kenangan yang abadi.",
    descriptionEn:
      "Scent Design is a bespoke olfactory experience curated to enhance spatial identity. Each aroma is tailored to evoke emotion, memory, and a refined sense of place.",
    descriptionId:
      "Scent Design adalah pengalaman penciuman khusus yang dikurasi untuk memperkuat identitas ruang. Setiap aroma dirancang untuk membangkitkan emosi, kenangan, dan rasa tempat yang elegan.",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: 3,
    slug: "vault-security",
    nameEn: "Vault Security",
    nameId: "Vault Security",
    summaryEn: "High-level identity protection and biometric security systems for complete privacy.",
    summaryId: "Perlindungan identitas tingkat tinggi dan sistem keamanan biometrik untuk privasi menyeluruh.",
    descriptionEn:
      "Vault Security provides advanced biometric access control and privacy protection systems, ensuring the highest level of personal and data security for every guest.",
    descriptionId:
      "Vault Security menyediakan kontrol akses biometrik canggih dan sistem perlindungan privasi, memastikan tingkat keamanan pribadi dan data tertinggi bagi setiap tamu.",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
];

export const seedDashboardQuickActions: DashboardQuickAction[] = [
  { id: 1, slug: "valet-request", labelEn: "Valet Request", labelId: "Permintaan Valet", category: "ASSISTANCE", isActive: true, createdAt: "2026-02-20T00:00:00.000Z" },
  { id: 2, slug: "spa-booking", labelEn: "Spa Booking", labelId: "Reservasi Spa", category: "SERVICE", isActive: true, createdAt: "2026-02-20T00:00:00.000Z" },
  { id: 3, slug: "fine-dining-reservation", labelEn: "Fine Dining", labelId: "Santapan Istimewa", category: "DINING", isActive: true, createdAt: "2026-02-20T00:00:00.000Z" },
  { id: 4, slug: "private-butler-call", labelEn: "Private Butler", labelId: "Butler Pribadi", category: "ASSISTANCE", isActive: true, createdAt: "2026-02-20T00:00:00.000Z" },
];

export const seedPromotions: Promotion[] = [
  {
    id: 1,
    slug: "ethereal-nights-winter-offer",
    nameEn: "Ethereal Nights Winter Offer",
    nameId: "Ethereal Nights Winter Offer",
    headlineEn: "The Ethereal Nights",
    headlineId: "Malam-Malam Etereal",
    summaryEn: "Enjoy an exclusive 30% winter privilege on luxury stays at L'Éclat.",
    summaryId: "Nikmati privilese eksklusif diskon 30% untuk masa menginap mewah musim dingin di L'Éclat.",
    descriptionEn:
      "The Ethereal Nights Winter Offer grants a 30% exclusive privilege for guests who appreciate silence, privacy, and refined luxury. Experience curated comfort within an intimate architectural sanctuary.",
    descriptionId:
      "Ethereal Nights Winter Offer memberikan privilese eksklusif 30% bagi tamu yang menghargai keheningan, privasi, dan kemewahan yang elegan. Rasakan kenyamanan terkurasi di dalam sanctuary arsitektural yang intim.",
    callToAction: { labelEn: "Claim Privilege", labelId: "Klaim Privilese", url: "/booking" },
    discountPercentage: 30,
    startDate: "2026-12-01T00:00:00.000Z",
    endDate: "2027-01-31T23:59:59.000Z",
    status: "published",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
];

export const seedTestimonials: Testimonial[] = [
  {
    id: "testimonial-obsidian-resident",
    slug: "structured-dream-experience",
    authorName: "The Obsidian Resident",
    authorRoleEn: "Private Guest",
    authorRoleId: "Tamu Pribadi",
    contentEn: "Like staying inside a structured dream. L'Éclat is not a hotel — it is an aura.",
    contentId: "Seperti menginap di dalam mimpi yang tertata. L'Éclat bukan sekadar hotel — ia adalah sebuah aura.",
    summaryEn: "A private guest describes L'Éclat as a structured dream and immersive aura experience.",
    summaryId: "Seorang tamu pribadi menggambarkan L'Éclat sebagai mimpi yang tertata dan pengalaman aura yang mendalam.",
    rating: 5,
    status: "published",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: "testimonial-royal-suite-guest",
    slug: "infinity-suite-ocean-serenity",
    authorName: "Amara Laurent",
    authorRoleEn: "Royal Infinity Suite Guest",
    authorRoleId: "Tamu Royal Infinity Suite",
    contentEn:
      "Waking up to the infinity pool merging with the ocean horizon felt surreal. Every detail was intentional, every silence meaningful.",
    contentId:
      "Terbangun dengan kolam infinity yang menyatu dengan cakrawala laut terasa surreal. Setiap detail terasa disengaja, setiap keheningan bermakna.",
    summaryEn: "A Royal Infinity Suite guest shares a serene ocean-facing luxury experience.",
    summaryId: "Seorang tamu Royal Infinity Suite berbagi pengalaman mewah yang tenang menghadap laut.",
    rating: 5,
    status: "published",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: "testimonial-wildwood-villa-family",
    slug: "forest-villa-architectural-harmony",
    authorName: "Daniel Verhoeven",
    authorRoleEn: "Wildwood Villa Guest",
    authorRoleId: "Tamu Wildwood Villa",
    contentEn:
      "The villa breathes with the forest. It is rare to find architecture that respects nature this deeply while maintaining such refinement.",
    contentId:
      "Villa ini bernapas bersama hutan. Sangat jarang menemukan arsitektur yang menghormati alam sedalam ini sambil tetap menjaga keanggunan.",
    summaryEn: "Guest highlights architectural harmony and immersive forest experience at Wildwood Villa.",
    summaryId: "Tamu menyoroti harmoni arsitektural dan pengalaman hutan yang mendalam di Wildwood Villa.",
    rating: 5,
    status: "published",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: "testimonial-azure-manor-group",
    slug: "azure-glass-manor-grand-stay",
    authorName: "Sophia Nakamura",
    authorRoleEn: "Azure Glass Manor Guest",
    authorRoleId: "Tamu Azure Glass Manor",
    contentEn:
      "Hosting our private gathering at Azure Glass Manor was unforgettable. The panoramic glass walls created a living masterpiece of sky and light.",
    contentId:
      "Menyelenggarakan acara privat kami di Azure Glass Manor adalah pengalaman tak terlupakan. Dinding kaca panorama menciptakan mahakarya hidup dari langit dan cahaya.",
    summaryEn: "A guest recounts hosting an unforgettable private gathering at Azure Glass Manor.",
    summaryId: "Seorang tamu menceritakan pengalaman menyelenggarakan acara privat yang tak terlupakan di Azure Glass Manor.",
    rating: 5,
    status: "published",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
  {
    id: "testimonial-security-experience",
    slug: "discreet-vault-level-privacy",
    authorName: "Confidential Client",
    authorRoleEn: "Private Executive Guest",
    authorRoleId: "Tamu Eksekutif Pribadi",
    contentEn: "The level of discretion and biometric security provided a peace of mind I have never experienced elsewhere.",
    contentId: "Tingkat kerahasiaan dan keamanan biometrik yang diberikan menghadirkan ketenangan pikiran yang belum pernah saya rasakan di tempat lain.",
    summaryEn: "Executive guest praises the biometric security and discretion standards.",
    summaryId: "Tamu eksekutif memuji standar keamanan biometrik dan kerahasiaan.",
    rating: 5,
    status: "published",
    createdAt: "2026-02-17T00:00:00.000Z",
    updatedAt: "2026-02-17T00:00:00.000Z",
  },
];

export const seedBrandStory: BrandStory = {
  id: "brand-story-legacy",
  slug: "our-legacy",
  hero: {
    headlineEn: "The Legacy",
    headlineId: "Warisan",
    subheadlineEn: "Our Heritage Since 1926",
    subheadlineId: "Warisan Kami Sejak 1926",
    descriptionEn:
      "Founded in 1926 by the Obsidian family, L'Éclat began as a private sanctuary for thinkers, artists, and leaders of the old world.",
    descriptionId:
      "Didirikan pada tahun 1926 oleh keluarga Obsidian, L'Éclat bermula sebagai sanctuary pribadi bagi para pemikir, seniman, dan pemimpin dunia lama.",
  },
  milestones: [
    { id: "milestone-1926", year: 1926, titleEn: "The Foundation", titleId: "Awal Pendirian", descriptionEn: "Originally established as a private manor in the French Riviera, becoming a symbol of architectural avant-garde.", descriptionId: "Awalnya didirikan sebagai manor pribadi di French Riviera, menjadi simbol arsitektur avant-garde." },
    { id: "milestone-1960", year: 1960, titleEn: "Global Expansion", titleId: "Ekspansi Global", descriptionEn: "Expansion into New York with a landmark skyscraper residence blending industrial strength with European refinement.", descriptionId: "Berekspansi ke New York dengan hunian pencakar langit ikonik yang memadukan kekuatan industrial dengan keanggunan Eropa." },
    { id: "milestone-2026", year: 2026, titleEn: "The Modern Era", titleId: "Era Modern", descriptionEn: "Redefining modern luxury through digital excellence, sustainable craftsmanship, and elevated privacy standards.", descriptionId: "Mendefinisikan ulang kemewahan modern melalui keunggulan digital, kerajinan berkelanjutan, dan standar privasi yang lebih tinggi." },
  ],
  archive: {
    referenceCode: "0882",
    collectionNameEn: "Archival Collection — Obsidian Vault",
    collectionNameId: "Koleksi Arsip — Obsidian Vault",
    media: {
      url: "https://images.unsplash.com/photo-1551133990-7eee22ad75c5?q=80&w=2000",
      altEn: "Historic architectural archive from Obsidian Vault collection",
      altId: "Arsip arsitektural bersejarah dari koleksi Obsidian Vault",
    },
  },
  founderQuote: {
    quoteEn: "Luxury is not about possession, but about the preservation of one's essence within the flow of time.",
    quoteId: "Kemewahan bukan soal kepemilikan, melainkan tentang menjaga esensi diri dalam arus waktu.",
    authorName: "A. Obsidian",
    authorTitleEn: "Founder",
    authorTitleId: "Pendiri",
    year: 1926,
    summaryEn: "A defining philosophy of luxury articulated by founder A. Obsidian in 1926.",
    summaryId: "Filosofi kemewahan yang mendefinisikan, diungkapkan oleh pendiri A. Obsidian pada tahun 1926.",
  },
  callToAction: {
    headlineEn: "Become Part of the Future Heritage",
    headlineId: "Jadilah Bagian dari Warisan Masa Depan",
    descriptionEn: "Join a lineage of visionaries who define modern luxury living.",
    descriptionId: "Bergabunglah dengan garis keturunan para visioner yang mendefinisikan hidup mewah modern.",
    // Diperbaiki: dulu menunjuk ke "/residences" yang tidak ada rutenya (404).
    button: { labelEn: "Explore Residences", labelId: "Jelajahi Hunian", url: "/rooms" },
  },
  seo: {
    metaTitleEn: "Our Legacy — L'Éclat Heritage Since 1926",
    metaTitleId: "Warisan Kami — Sejarah L'Éclat Sejak 1926",
    metaDescriptionEn: "Discover the heritage of L'Éclat, founded in 1926, redefining architectural luxury and private residency excellence.",
    metaDescriptionId: "Temukan warisan L'Éclat, didirikan pada 1926, yang mendefinisikan ulang kemewahan arsitektural dan keunggulan hunian pribadi.",
  },
  status: "published",
  createdAt: "2026-02-17T00:00:00.000Z",
  updatedAt: "2026-02-17T00:00:00.000Z",
};

export const seedContactPage: ContactPage = {
  id: "contact-page-main",
  slug: "contact",
  hero: { headlineEn: "Reach L'Éclat", headlineId: "Hubungi L'Éclat", subheadlineEn: "The Concierge", subheadlineId: "Sang Concierge" },
  contactMethods: [
    { id: "contact-phone-primary", type: "phone", labelEn: "Primary Phone", labelId: "Telepon Utama", value: "+62 21 7890 1234", url: "tel:+622178901234" },
    { id: "contact-whatsapp-concierge", type: "whatsapp", labelEn: "WhatsApp Concierge", labelId: "Concierge WhatsApp", value: "+62 812 3456 7890", url: "https://wa.me/6281234567890" },
    { id: "contact-location-scbd", type: "location", labelEn: "Residence Location", labelId: "Lokasi Hunian", value: "SCBD Lot 28, Jakarta, Indonesia" },
  ],
  socialLinks: [
    { platform: "Instagram", url: "https://instagram.com/leclat" },
    { platform: "X", url: "https://x.com/leclat" },
    { platform: "Facebook", url: "https://facebook.com/leclat" },
  ],
  map: {
    titleEn: "SCBD Residence Location",
    titleId: "Lokasi Hunian SCBD",
    latitude: -6.2272546,
    longitude: 106.8072314,
    embedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.275824985233!2d106.80723147573138!3d-6.227254560986062!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f15049383921%3A0xe54e179116e036e4!2sSCBD!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid",
    addressEn: "SCBD Lot 28, Jakarta, Indonesia",
    addressId: "SCBD Lot 28, Jakarta, Indonesia",
  },
  seo: {
    metaTitleEn: "Contact L'Éclat Concierge | Private Luxury Residence Jakarta",
    metaTitleId: "Kontak Concierge L'Éclat | Hunian Mewah Pribadi Jakarta",
    metaDescriptionEn: "Contact L'Éclat private concierge in Jakarta. Reach our luxury residence via phone, WhatsApp, or visit our SCBD location.",
    metaDescriptionId: "Hubungi concierge pribadi L'Éclat di Jakarta. Jangkau hunian mewah kami melalui telepon, WhatsApp, atau kunjungi lokasi SCBD kami.",
  },
  status: "published",
  createdAt: "2026-02-17T00:00:00.000Z",
  updatedAt: "2026-02-17T00:00:00.000Z",
};

export const seedFaqEntities: FaqEntity[] = [
  {
    id: 1,
    slug: "how-to-secure-private-residence",
    question_en: "How to secure a private luxury residence at L'Éclat?",
    question_id: "Bagaimana cara mengamankan hunian mewah pribadi di L'Éclat?",
    answer_en: "To secure a private residence at L'Éclat, guests must complete a verified membership process. After approval, reservations can be managed through the private resident dashboard.",
    answer_id: "Untuk mengamankan hunian pribadi di L'Éclat, tamu harus menyelesaikan proses keanggotaan yang terverifikasi. Setelah disetujui, reservasi dapat dikelola melalui dashboard penghuni pribadi.",
    meta_title_en: "How to Secure a Private Luxury Residence | L'Éclat Official FAQ",
    meta_title_id: "Cara Mengamankan Hunian Mewah Pribadi | FAQ Resmi L'Éclat",
    meta_description_en: "Learn how to secure a private luxury residence at L'Éclat, including membership verification and exclusive booking procedures.",
    meta_description_id: "Pelajari cara mengamankan hunian mewah pribadi di L'Éclat, termasuk verifikasi keanggotaan dan prosedur reservasi eksklusif.",
    sort_order: 1,
    is_active: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  },
  {
    id: 2,
    slug: "what-is-included-in-concierge-service",
    question_en: "What is included in the 24/7 concierge service?",
    question_id: "Apa saja yang termasuk dalam layanan concierge 24/7?",
    answer_en: "Our 24/7 concierge service includes private jet charters, chauffeur services, bespoke in-room dining, event planning, and professional security arrangements.",
    answer_id: "Layanan concierge 24/7 kami mencakup carter jet pribadi, layanan sopir, santapan khusus di dalam kamar, perencanaan acara, dan pengaturan keamanan profesional.",
    meta_title_en: "24/7 Concierge Services at L'Éclat | Luxury Lifestyle Support",
    meta_title_id: "Layanan Concierge 24/7 di L'Éclat | Dukungan Gaya Hidup Mewah",
    meta_description_en: "Discover what is included in L'Éclat's 24/7 concierge service, from private aviation arrangements to personal security and bespoke dining.",
    meta_description_id: "Temukan apa saja yang termasuk dalam layanan concierge 24/7 L'Éclat, mulai dari pengaturan penerbangan pribadi hingga keamanan personal dan santapan khusus.",
    sort_order: 2,
    is_active: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  },
  {
    id: 3,
    slug: "are-luxury-residences-pet-friendly",
    question_en: "Are L'Éclat luxury residences pet-friendly?",
    question_id: "Apakah hunian mewah L'Éclat ramah terhadap hewan peliharaan?",
    answer_en: "Yes. Selected residences provide dedicated pet suites and grooming services. Guests are advised to inform the concierge at least 48 hours prior to arrival.",
    answer_id: "Ya. Hunian tertentu menyediakan suite khusus hewan peliharaan dan layanan grooming. Tamu disarankan untuk menginformasikan concierge setidaknya 48 jam sebelum kedatangan.",
    meta_title_en: "Are Luxury Residences Pet-Friendly? | L'Éclat FAQ",
    meta_title_id: "Apakah Hunian Mewah Ramah Hewan Peliharaan? | FAQ L'Éclat",
    meta_description_en: "Find out whether L'Éclat luxury residences accommodate pets and what premium services are available for companion animals.",
    meta_description_id: "Cari tahu apakah hunian mewah L'Éclat menerima hewan peliharaan dan layanan premium apa saja yang tersedia untuk hewan pendamping.",
    sort_order: 3,
    is_active: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  },
  {
    id: 4,
    slug: "can-i-host-private-events-in-luxury-suite",
    question_en: "Can I host private events in a luxury suite or penthouse?",
    question_id: "Bisakah saya menyelenggarakan acara privat di suite atau penthouse mewah?",
    answer_en: "Selected penthouses and manor residences are equipped to host private events for up to 50 guests. Our in-house event team ensures total discretion and operational excellence.",
    answer_id: "Penthouse dan hunian manor tertentu dilengkapi untuk menyelenggarakan acara privat hingga 50 tamu. Tim acara internal kami memastikan kerahasiaan penuh dan keunggulan operasional.",
    meta_title_en: "Hosting Private Events in Luxury Suites | L'Éclat Residences",
    meta_title_id: "Menyelenggarakan Acara Privat di Suite Mewah | Hunian L'Éclat",
    meta_description_en: "Learn about hosting exclusive private events inside L'Éclat penthouses and manor residences with full concierge and event management support.",
    meta_description_id: "Pelajari cara menyelenggarakan acara privat eksklusif di dalam penthouse dan hunian manor L'Éclat dengan dukungan penuh concierge dan manajemen acara.",
    sort_order: 4,
    is_active: true,
    created_at: "2026-01-01T00:00:00Z",
    updated_at: "2026-01-01T00:00:00Z",
  },
];

export const seedPrivacyPolicy: PrivacyPolicyEntity = {
  id: "pp-2026-001",
  slug: "privacy-policy",
  title_en: "Privacy Policy",
  title_id: "Kebijakan Privasi",
  meta_title_en: "Privacy Policy | L'Éclat Residence Official Legal Statement",
  meta_title_id: "Kebijakan Privasi | Pernyataan Hukum Resmi L'Éclat Residence",
  meta_description_en: "Read the official privacy policy of L'Éclat Residence, including data collection practices, confidentiality standards, and digital security measures.",
  meta_description_id: "Baca kebijakan privasi resmi L'Éclat Residence, termasuk praktik pengumpulan data, standar kerahasiaan, dan langkah-langkah keamanan digital.",
  version: "1.0.0",
  effective_date: "2026-02-14T00:00:00Z",
  last_updated: "2026-02-14T00:00:00Z",
  is_active: true,
  sections: [
    { id: "pp-sec-001", slug: "data-collection", title_en: "Data Collection", title_id: "Pengumpulan Data", content_en: "At L'Éclat Residence, privacy is not a feature; it is our foundation. We collect only the information strictly necessary to deliver a seamless, secure, and ultra-private concierge experience. This may include identity verification data, booking preferences, and secure communication details.", content_id: "Di L'Éclat Residence, privasi bukan sekadar fitur; privasi adalah fondasi kami. Kami hanya mengumpulkan informasi yang benar-benar diperlukan untuk memberikan pengalaman concierge yang lancar, aman, dan sangat pribadi. Ini dapat mencakup data verifikasi identitas, preferensi reservasi, dan detail komunikasi yang aman.", sort_order: 1, is_active: true },
    { id: "pp-sec-002", slug: "confidentiality", title_en: "Confidentiality", title_id: "Kerahasiaan", content_en: "All guest information is treated with absolute confidentiality. No third-party access is granted without explicit legal obligation. Residency records, booking details, and personal preferences remain entirely private and protected.", content_id: "Seluruh informasi tamu diperlakukan dengan kerahasiaan mutlak. Tidak ada akses pihak ketiga yang diberikan tanpa kewajiban hukum yang jelas. Catatan hunian, detail reservasi, dan preferensi pribadi tetap sepenuhnya privat dan terlindungi.", sort_order: 2, is_active: true },
    { id: "pp-sec-003", slug: "digital-security", title_en: "Digital Security", title_id: "Keamanan Digital", content_en: "We utilize enterprise-grade encryption protocols and continuous monitoring to safeguard personal data. Access to digital systems is restricted, logged, and audited to ensure complete data integrity and protection.", content_id: "Kami menggunakan protokol enkripsi setara enterprise dan pemantauan berkelanjutan untuk melindungi data pribadi. Akses ke sistem digital dibatasi, dicatat, dan diaudit untuk memastikan integritas dan perlindungan data secara menyeluruh.", sort_order: 3, is_active: true },
    { id: "pp-sec-004", slug: "trust-guarantee", title_en: "Trust Guarantee", title_id: "Jaminan Kepercayaan", content_en: "For legal inquiries or further clarification regarding this policy, residents may contact our private legal department through their designated concierge channel.", content_id: "Untuk pertanyaan hukum atau klarifikasi lebih lanjut mengenai kebijakan ini, penghuni dapat menghubungi departemen hukum pribadi kami melalui saluran concierge yang telah ditentukan.", sort_order: 4, is_active: true },
  ],
};

// Password demo di-hash SHA-256 (lihat DEMO_USER_PASSWORD / DEMO_ADMIN_PASSWORD di atas).
export const seedUsers: User[] = [
  {
    id: DEMO_USER_ID,
    name: "Fauzi Septiansyah",
    email: DEMO_USER_EMAIL,
    passwordHash: "a109e36947ad56de1dca1cc49f0ef8ac9ad9a7b1aa0df41fb3c4cb73c1ff01ea",
    phone: "+62 812 3456 7890",
    profileImage: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?q=80&w=2070",
    role: "USER",
    isActive: true,
    createdAt: "2025-01-10T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: DEMO_ADMIN_ID,
    name: "Sanctuary Admin",
    email: DEMO_ADMIN_EMAIL,
    passwordHash: "3eb3fe66b31e3b4d10fa70b5cad49c7112294af6ae4e476a1c405155d45aa121",
    phone: "+62 811 000 111",
    profileImage: "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=1974",
    role: "SUPER_ADMIN",
    isActive: true,
    createdAt: "2025-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
];

// Diperbaiki: dulu semua booking.userId = "usr_001" padahal tidak ada user dengan id itu
// (users[].id berupa UUID), sehingga dashboard akun selalu kosong. Sekarang mengarah
// ke DEMO_USER_ID yang benar-benar ada di seedUsers.
export const seedBookings: Booking[] = [
  {
    id: "book_99281",
    bookingCode: "LX-99281",
    userId: DEMO_USER_ID,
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
    userId: DEMO_USER_ID,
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
    userId: DEMO_USER_ID,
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
    userId: DEMO_USER_ID,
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

// Mirrors backend-booking-hotel/databases-query/content-service.sql's seed
// vouchers exactly, so the two stay behaviorally identical if/when this
// frontend mock is later swapped for real API calls to content-service.
export const seedVouchers: Voucher[] = [
  {
    id: "v_welcome10",
    code: "WELCOME10",
    description: "10% off your first stay, up to IDR 2,000,000.",
    discountType: "PERCENTAGE",
    discountValue: 10,
    maxDiscountAmount: 2000000,
    minBookingAmount: 5000000,
    usageLimit: null,
    usedCount: 0,
    validFrom: "2026-01-01",
    validUntil: "2026-12-31",
    isActive: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "v_lxflat500k",
    code: "LXFLAT500K",
    description: "Flat IDR 500,000 off any booking above IDR 8,000,000.",
    discountType: "FIXED",
    discountValue: 500000,
    maxDiscountAmount: null,
    minBookingAmount: 8000000,
    usageLimit: 100,
    usedCount: 3,
    validFrom: "2026-01-01",
    validUntil: "2026-12-31",
    isActive: true,
    createdAt: "2026-01-01T00:00:00.000Z",
    updatedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "v_expired2025",
    code: "EXPIRED2025",
    description: "Legacy 2025 promotion, kept as a seed example of an expired voucher.",
    discountType: "PERCENTAGE",
    discountValue: 15,
    maxDiscountAmount: 1000000,
    minBookingAmount: 0,
    usageLimit: null,
    usedCount: 12,
    validFrom: "2025-01-01",
    validUntil: "2025-12-31",
    isActive: true,
    createdAt: "2025-01-01T00:00:00.000Z",
    updatedAt: "2025-01-01T00:00:00.000Z",
  },
];
