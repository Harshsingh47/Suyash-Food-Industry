export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  author: string;
  image: string;
  category: string;
  readTime: string;
  sections: { heading: string; body: string[] }[];
  relatedProductSlug?: string;
  relatedProductName?: string;
}

export const defaultArticles: BlogArticle[] = [
  {
    id: 'blog-1',
    slug: 'benefits-of-cold-pressed-wild-apricot-oil',
    title: 'The Miracles of Wild Apricot Oil (Chuli): Himalayan Skincare & Hair Wisdom',
    excerpt:
      'Cold-pressed from wild mountain apricot seeds in the high valleys of Himachal, Chuli oil is rich in vitamins A and E, oleic acids, and natural emollients.',
    date: 'August 14, 2026',
    author: 'Saroj Sharma',
    image: '/images/products/pure-wild-apricot-oil-suyash-industries.jpeg',
    category: 'Herbal Wellness',
    readTime: '4 min read',
    relatedProductSlug: 'pure-apricot-oil',
    relatedProductName: "Pure Apricot Oil (Saroj's Heritage)",
    sections: [
      {
        heading: 'What Makes Wild Chuli Kernel Oil Special?',
        body: [
          'Across the upper valleys of Shimla, Kinnaur, and Solan in Himachal Pradesh, wild apricot trees (locally known as Chuli) flourish naturally without chemical sprays or synthetic fertilizers.',
          'Unlike solvent-extracted cosmetic oils that undergo bleaching and deodorizing at high temperatures, authentic Chuli oil is wood cold-pressed below 40°C so its delicate gamma-linolenic acid, oleic acid, and fat-soluble vitamins A and E remain intact.',
        ],
      },
      {
        heading: 'Daily Uses: From Baby Massage to Deep Hair Nourishment',
        body: [
          'Traditional mountain households rely on cold-pressed apricot oil throughout dry Himalayan winters to protect skin barriers from windburn and dehydration without clogging pores.',
          'Warm 4–5 drops between your palms before applying to damp skin after bathing, or massage into the scalp overnight once a week for softer hair strands and balanced scalp moisture.',
        ],
      },
    ],
  },
  {
    id: 'blog-2',
    slug: 'why-unpolished-red-rice-is-better',
    title: 'Why Unpolished Himalayan Lal Chawal Outperforms Commercial White Rice',
    excerpt:
      'Unpolished red rice preserves the bran and germ layer where maximum dietary fiber, anthocyanin antioxidants, and trace minerals reside.',
    date: 'September 2, 2026',
    author: 'Dr. R. K. Verma',
    image: '/images/products/lal-chawal-suyash-food-industries.jpeg',
    category: 'Nutrition & Health',
    readTime: '5 min read',
    relatedProductSlug: 'lal-chawal-himachali-red-rice',
    relatedProductName: 'Lal Chawal (Himachali Red Rice)',
    sections: [
      {
        heading: 'Whole-Grain Bran Means Sustained Energy',
        body: [
          'Industrial rice milling strips away the outer ruby-red bran coat and nutrient-dense germ just to create a bright white finish—removing nearly 70% of naturally occurring iron, magnesium, and B vitamins along the way.',
          'Himachali Lal Chawal retains its ruby anthocyanin-rich outer bran, delivering slow-release complex carbohydrates, dietary fiber, and a comforting earthy aroma that pairs effortlessly with pahadi rajma and tempered dal.',
        ],
      },
      {
        heading: 'How to Cook Unpolished Himalayan Red Rice Perfectly',
        body: [
          'Rinse gently once without scrubbing away the red bran coating. Soak in cool water for 30–40 minutes before cooking.',
          'Use 2.5 cups of water per 1 cup of soaked Lal Chawal in a heavy-bottomed pot or stovetop pressure cooker (2 medium-flame whistles) for fluffy, non-sticky grains.',
        ],
      },
    ],
  },
  {
    id: 'blog-3',
    slug: 'understanding-traditional-bilona-desi-ghee',
    title: 'The Ancient Art of Vedic Bilona Churned Desi Ghee in Mountain Villages',
    excerpt:
      'How cultured whole cow curd is slow-churned in wooden pots to yield golden, aromatic, gut-healing clarified butterfat.',
    date: 'October 19, 2026',
    author: 'Dimple Chauhan',
    image: '/images/products/pure-desi-ghee-suyash-food-industries.png',
    category: 'Artisanal Heritage',
    readTime: '5 min read',
    relatedProductSlug: 'pure-desi-ghee',
    relatedProductName: "Pure Desi Ghee (Saroj's Heritage)",
    sections: [
      {
        heading: 'Curd-Churned vs. Industrial Cream Ghee',
        body: [
          'Most supermarket ghee skips fermentation altogether by centrifuging raw cream straight into clarified fat. In contrast, the traditional Bilona method begins with boiling whole grass-fed cow milk and culturing it overnight into full-fat dahi (curd).',
          'At dawn, the curd is bi-directionally churned with a wooden madhani to separate white Makhan (cultured butter), which is then slow-simmered on low heat until milk solids caramelize and a characteristic danedaar (granular) aroma emerges.',
        ],
      },
      {
        heading: 'Digestibility, Butyric Acid & Culinary Stability',
        body: [
          'Because Bilona ghee is made from cultured curd, trace lactose and casein are naturally broken down while short-chain fatty acids like butyric acid are concentrated—supporting digestive comfort.',
          'With a naturally high smoke point around 250°C, it holds up cleanly for tempering spices, drizzling over hot Bajra or Makki roti, and festive sweet preparation.',
        ],
      },
    ],
  },
];
