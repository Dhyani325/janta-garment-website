export type GarmentCategory = "Kurta" | "Koti Suit" | "Indo-Western";

export interface GarmentSet {
  id: string;
  setNumber: string;
  name: string;
  subtitle: string;
  category: GarmentCategory;
  colorway: string;
  craft: string;
  fabric: string;
  occasion: string;
  priceRange: string;
  fullImage: string;
  detailImage?: string;
  description: string;
  highlights: string[];
}

export const GARMENT_COLLECTION: GarmentSet[] = [
  {
    id: "ivory-floral-kurta",
    setNumber: "01",
    name: "Mayur Bagh Zardozi Kurta",
    subtitle: "Hand-embroidered peacock & floral silk",
    category: "Kurta",
    colorway: "Ivory Champagne & Multi-Resham",
    craft: "Resham, Zari & Pearl Placket",
    fabric: "Raw Mulberry Silk",
    occasion: "Day Wedding • Mehndi • Pooja",
    priceRange: "Atelier Exclusive",
    fullImage: "/images/collection/01-ivory-floral-kurta-full.jpg",
    detailImage: "/images/collection/01-ivory-floral-kurta-detail.jpg",
    description:
      "An heirloom-grade ivory raw silk kurta richly embroidered with crimson, emerald, and antique-gold floral vines, dancing peacocks along the hem, and a hand-finished pearl button placket.",
    highlights: [
      "Intricate multi-thread resham & zari motif work",
      "Pearl-accented mandarin collar & stitched placket",
      "Paired with crisp tailored ivory churidar trousers",
    ],
  },
  {
    id: "ivory-jacquard-indowestern",
    setNumber: "02",
    name: "Noor-e-Bahar Bandhgala Ensemble",
    subtitle: "Botanical jacquard asymmetrical Indo-Western",
    category: "Indo-Western",
    colorway: "Pearl Ivory, Mint & Coral",
    craft: "Woven Floral Brocade & Crystal Buttons",
    fabric: "Textured Silk Jacquard",
    occasion: "Reception • Engagement • Sangeet",
    priceRange: "Atelier Exclusive",
    fullImage: "/images/collection/02-ivory-jacquard-indowestern-full.jpg",
    detailImage: "/images/collection/02-ivory-jacquard-indowestern-detail.jpg",
    description:
      "Structured bandhgala tailoring meets effortless Indo-Western layering. Features pastel floral jacquard weaving, faceted crystal buttons, and a pleated asymmetrical inner kurta.",
    highlights: [
      "3D floral textured jacquard outer jacket",
      "Asymmetrical draped inner tunic with pintuck border",
      "Custom crystal-inlaid metallic buttons",
    ],
  },
  {
    id: "teal-geometric-koti-suit",
    setNumber: "03",
    name: "Rajasva Teal & Ivory Koti Suit",
    subtitle: "Crimson-ivory geometric waistcoat over silk kurta",
    category: "Koti Suit",
    colorway: "Deep Peacock Teal & Ivory",
    craft: "Woven Geometric Motif Koti",
    fabric: "Pure Tussar & Dupion Silk",
    occasion: "Sangeet • Festive • Haldi Night",
    priceRange: "Atelier Exclusive",
    fullImage: "/images/collection/03-teal-geometric-koti-suit-full.jpg",
    description:
      "Rich jewel-toned peacock teal silk kurta elevated by a structured ivory Nehru koti patterned in fine crimson and slate geometric medallions.",
    highlights: [
      "Tailored sleeveless koti with mandarin collar",
      "Lustrous deep teal silk kurta with fluid drape",
      "Versatile two-piece ceremonial pairing",
    ],
  },
  {
    id: "teal-mirror-kurta",
    setNumber: "04",
    name: "Aaina Shisha Velvet-Silk Kurta",
    subtitle: "Tonal emerald-teal mirror & threadwork",
    category: "Kurta",
    colorway: "Emerald Peacock Teal",
    craft: "Geometric Shisha Mirror & Sequin Work",
    fabric: "Silk Velvet Blend",
    occasion: "Sangeet • Cocktail • Evening Celebration",
    priceRange: "Atelier Exclusive",
    fullImage: "/images/collection/04-teal-mirror-kurta-full.jpg",
    detailImage: "/images/collection/04-teal-mirror-kurta-detail.jpg",
    description:
      "Designed to catch warm evening light, this deep teal kurta features vertical diamond lattices of hand-placed mirror-work and tonal silk embroidery.",
    highlights: [
      "Precision geometric shisha mirror placement",
      "Lustrous silk sheen that shifts under evening lighting",
      "Clean concealed placket with tonal collar detailing",
    ],
  },
  {
    id: "paisley-heritage-koti-suit",
    setNumber: "05",
    name: "Shahi Kalamkari Paisley Koti Suit",
    subtitle: "Archival paisley jacket over ivory silk kurta",
    category: "Koti Suit",
    colorway: "Cream Ivory & Heritage Multicolor",
    craft: "Kalamkari-Inspired Paisley & Border Work",
    fabric: "Artisanal Woven Silk",
    occasion: "Wedding Ceremony • Festive Gala",
    priceRange: "Atelier Exclusive",
    fullImage: "/images/collection/05-paisley-heritage-koti-suit-full.jpg",
    description:
      "A regal statement piece uniting a luminous ivory kurta with an ornate paisley-arch koti crafted in crimson, ochre, onyx, and forest green.",
    highlights: [
      "Mirrored twin-paisley chest composition",
      "Traditional geometric border trim along the hem",
      "Breathable ivory silk base for all-day comfort",
    ],
  },
  {
    id: "wine-plum-indowestern",
    setNumber: "06",
    name: "Maharaja Plum Geometric Indo-Western",
    subtitle: "Monochrome burgundy textured jacket & kurta",
    category: "Indo-Western",
    colorway: "Deep Wine Plum",
    craft: "Tonal Chevron Thread & Micro-Sequin",
    fabric: "Structured Silk Crepe",
    occasion: "Cocktail • Reception • Baraat Night",
    priceRange: "Atelier Exclusive",
    fullImage: "/images/collection/06-wine-plum-indowestern-full.jpg",
    detailImage: "/images/collection/06-wine-plum-indowestern-detail.jpg",
    description:
      "Commanding dark-luxury tailoring in deep wine plum. Features a sculpted open-front Indo-Western jacket with geometric quilting and subtle tonal sequins over matching trousers.",
    highlights: [
      "Monochrome wine palette with architectural drape",
      "Geometric tonal embroidery with micro-sequin glint",
      "Complete 3-piece tailored jacket, kurta & trouser set",
    ],
  },
  {
    id: "rose-sage-shimmer-kurta",
    setNumber: "07",
    name: "Gulab-e-Zari Diamond Shimmer Kurta",
    subtitle: "Dusty rose & sage metallic fan-weave kurta",
    category: "Kurta",
    colorway: "Dusty Rose, Sage & Gold",
    craft: "Metallic Zari Lattice & Striped Collar",
    fabric: "Chanderi Zari Silk",
    occasion: "Engagement • Festive Brunch • Sangeet",
    priceRange: "Atelier Exclusive",
    fullImage: "/images/collection/07-rose-sage-shimmer-kurta-full.jpg",
    detailImage: "/images/collection/07-rose-sage-shimmer-kurta-detail.jpg",
    description:
      "Sophisticated interplay of muted rose, sage green, and spun-gold threadwork forming radiating diamond fans across an airy Chanderi silk silhouette.",
    highlights: [
      "Fine metallic zari fan-lattice pattern",
      "Contrast striped mandarin collar & placket",
      "Featherlight festive drape with crisp ivory trousers",
    ],
  },
  {
    id: "midnight-tonal-kurta",
    setNumber: "08",
    name: "Shabnam Midnight Tonal Kurta",
    subtitle: "Charcoal-navy chikankari & micro-shimmer",
    category: "Kurta",
    colorway: "Midnight Charcoal Navy",
    craft: "Tonal Chikankari & Fine Crystal Dust",
    fabric: "Pure Georgette Silk",
    occasion: "Cocktail • Reception • Evening Soirée",
    priceRange: "Atelier Exclusive",
    fullImage: "/images/collection/08-midnight-tonal-kurta-full.jpg",
    detailImage: "/images/collection/08-midnight-tonal-kurta-detail.jpg",
    description:
      "Understated dark luxury at its finest. Midnight charcoal-navy silk detailed with tonal geometric threadwork, subtle starlight micro-crystals, and a sheer embroidered hem.",
    highlights: [
      "Tone-on-tone geometric chikankari embroidery",
      "Subtle starlight micro-sequin shimmer",
      "Tailored slim silhouette with clean tonal placket",
    ],
  },
  {
    id: "emerald-botanical-kurta",
    setNumber: "09",
    name: "Vanya Emerald Botanical Silk Kurta",
    subtitle: "Teal & forest foliage motif ceremonial kurta",
    category: "Kurta",
    colorway: "Emerald Teal, Ochre & Crimson",
    craft: "Botanical Folio Print & Fine Gold Piping",
    fabric: "Fluid Mulberry Silk",
    occasion: "Mehndi • Festive Gathering • Destination Wedding",
    priceRange: "Atelier Exclusive",
    fullImage: "/images/collection/09-emerald-botanical-kurta-full.jpg",
    description:
      "Vibrant botanical artistry set against deep teal and emerald silk, finished with antique-gold leaf highlights and paired effortlessly with champagne-beige trousers.",
    highlights: [
      "Rich jewel-toned botanical foliage composition",
      "Detailed collar & placket trim with pearl buttons",
      "Paired with tailored sand-beige straight trousers",
    ],
  },
];

export interface CraftChapter {
  id: string;
  step: string;
  label: string;
  title: string;
  description: string;
  image: string;
  caption: string;
  accent: string;
}

export const CRAFT_STORY_CHAPTERS: CraftChapter[] = [
  {
    id: "silhouette",
    step: "01",
    label: "THE SILHOUETTE",
    title: "Architectural Indo-Western Tailoring",
    description:
      "Every Janta Garments ensemble begins with sharp shoulder geometry, balanced chest structure, and clean layered proportions built for effortless presence.",
    image: "/images/collection/06-wine-plum-indowestern-full.jpg",
    caption: "Set 06 — Maharaja Plum Geometric Indo-Western",
    accent: "Structured Drape",
  },
  {
    id: "embroidery",
    step: "02",
    label: "THE THREADWORK",
    title: "Heirloom Zardozi, Resham & Pearl Detailing",
    description:
      "Artisans trace floral vines, peacock motifs, and hand-stitched pearl plackets stitch by stitch—turning fine raw silk into wearable heritage.",
    image: "/images/collection/01-ivory-floral-kurta-detail.jpg",
    caption: "Macro Detail — Mayur Bagh Zardozi Kurta",
    accent: "Artisanal Zardozi",
  },
  {
    id: "shimmer",
    step: "03",
    label: "THE TEXTURE",
    title: "Shisha Mirror-Work & Zari Shimmer",
    description:
      "Precision diamond mirror lattices and metallic zari weaves catch ambient light from every angle without overpowering the garment's poise.",
    image: "/images/collection/04-teal-mirror-kurta-detail.jpg",
    caption: "Macro Detail — Aaina Shisha Velvet-Silk Kurta",
    accent: "Mirror & Zari",
  },
  {
    id: "reveal",
    step: "04",
    label: "THE COMPLETE LOOK",
    title: "From Wedding Baraats to Evening Receptions",
    description:
      "Whether paired with an embroidered Koti waistcoat or worn as a statement Bandhgala jacket, every piece is finished for the modern gentleman.",
    image: "/images/collection/02-ivory-jacquard-indowestern-full.jpg",
    caption: "Set 02 — Noor-e-Bahar Bandhgala Ensemble",
    accent: "Ready for Occasion",
  },
];
