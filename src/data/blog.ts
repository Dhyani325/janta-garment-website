/**
 * ============================================================================
 * JANTA GARMENTS — BRAND STORY & BLOG POSTS
 * Edit `BRAND_STORY` and `BLOG_POSTS` below to write your own story,
 * add new articles, or swap cover photos from /images/collection/.
 * ============================================================================
 */

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  coverImage: string;
  excerpt: string;
  paragraphs: string[];
}

export const BRAND_STORY = {
  eyebrow: "Our Heritage & Story",
  headline: "Born from Craft, Tailored for Generations.",
  lead: "Janta Garments began with a simple promise: every gentleman deserves ethnic wear that carries the soul of Indian handcraft alongside sharp, modern tailoring.",
  storyParagraphs: [
    "From delicate zardozi peacock embroidery and shisha mirror-work to crisp architectural Indo-Western silhouettes, our atelier partners directly with skilled karigars and weavers to bring heirloom quality into contemporary wardrobes.",
    "Whether dressing a groom for his baraat, styling groomsmen in coordinated Koti suits, or curating understated tonal kurtas for evening receptions, every stitch is measured for comfort, poise, and presence.",
  ],
  heroImage: "/images/collection/01-ivory-floral-kurta-detail.jpg",
  quote:
    "True luxury is felt in the drape of raw silk and remembered in every detail.",
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-choose-the-right-koti-suit",
    title: "How to Pair a Koti Suit for Wedding & Festive Occasions",
    category: "Styling Guide",
    date: "December 2026",
    readTime: "3 min read",
    coverImage: "/images/collection/05-paisley-heritage-koti-suit-full.jpg",
    excerpt:
      "Why layering an artisanal printed or embroidered Nehru koti over a solid silk kurta remains the most versatile men's wedding staple.",
    paragraphs: [
      "A well-cut Koti Suit bridges tradition and effortless comfort. For daytime ceremonies like Mehndi or Pooja, pair an ivory silk kurta with a rich Kalamkari or paisley waistcoat so the motifs take center stage.",
      "For evening functions, contrast a deep peacock teal kurta with a structured ivory geometric koti—creating clean visual balance without feeling heavy.",
    ],
  },
  {
    slug: "inside-zardozi-and-shisha-mirror-craft",
    title: "Inside the Weave: Zardozi Threadwork & Shisha Mirror Craft",
    category: "Craftsmanship",
    date: "December 2026",
    readTime: "4 min read",
    coverImage: "/images/collection/04-teal-mirror-kurta-detail.jpg",
    excerpt:
      "A closer look at the hand-guided embroidery techniques that give Janta Garments kurtas their signature texture under warm lighting.",
    paragraphs: [
      "Unlike flat printed textiles, hand-guided resham, zari, and shisha mirror work create depth that responds dynamically to movement and ambient light.",
      "Each mirror lattice and floral vine is spaced carefully across the chest placket and hem so the kurta drapes smoothly while keeping its crisp silhouette.",
    ],
  },
  {
    slug: "dark-luxury-indo-western-for-receptions",
    title: "Dark Luxury Tailoring: Dressing for Cocktail & Reception Nights",
    category: "Trend Report",
    date: "December 2026",
    readTime: "3 min read",
    coverImage: "/images/collection/06-wine-plum-indowestern-full.jpg",
    excerpt:
      "Why deep wine plum, midnight navy, and monochrome textured Bandhgala jackets are defining modern evening menswear.",
    paragraphs: [
      "Evening receptions call for rich, moody palettes that photograph cleanly under chandelier and spotlighting. Monochrome wine plum and charcoal-navy silhouettes deliver immediate authority.",
      "Pair an open-front textured Indo-Western jacket with matching tailored trousers for a sleek, elongated profile from ceremony to after-party.",
    ],
  },
];
