export const MEDIA_ASSETS = {
  heroComposition: {
    src: '/src/assets/images/hero_d2c_composition_1796646219409.jpg',
    alt: 'Editorial studio composition of D2C skincare, artisanal coffee tin, eyewear, and ceramic lifestyle products on travertine stone and burnt-orange plinth',
  },
  fashionEditorial: {
    src: '/src/assets/images/d2c_fashion_editorial_1796646219412.jpg',
    alt: 'Indian D2C fashion editorial portrait in warm off-white structured linen inside a sunlit concrete courtyard',
  },
  skincareCampaign: {
    src: '/src/assets/images/d2c_skincare_campaign_1796646221030.jpg',
    alt: 'Minimalist botanical skincare serum bottle and matte cream jar styled on raw travertine stone in warm sunlight',
  },
  foodBeverage: {
    src: '/src/assets/images/d2c_food_beverage_1796646221573.jpg',
    alt: 'Craft D2C cold brew aluminum cans and minimalist snack pouches staged on sunlit travertine stone steps',
  },
  techLifestyle: {
    src: '/src/assets/images/d2c_tech_lifestyle_1796646223021.jpg',
    alt: 'Matte charcoal wireless headphones, portable speaker, and ceramic tumbler arranged on architectural stone risers',
  },
  wellnessStudio: {
    src: '/src/assets/images/d2c_wellness_studio_1796646223572.jpg',
    alt: 'Modern D2C health and wellness supplement jars and botanical elixirs photographed on concrete plinths in a sunlit creative studio',
  },
} as const;

export interface BrandChallenge {
  id: string;
  number: string;
  statement: string;
  symptom: string;
  shift: string;
}

export const BRAND_CHALLENGES: BrandChallenge[] = [
  {
    id: 'unseen-product',
    number: '01',
    statement: 'Great products nobody knows about.',
    symptom: 'Months spent perfecting formulations, fabrics, or packaging—yet discovery stalls beyond friends and early buyers.',
    shift: 'We turn product advantages into scroll-stopping visual hooks and structured full-funnel acquisition.',
  },
  {
    id: 'unclear-identity',
    number: '02',
    statement: 'Social media pages without a clear identity.',
    symptom: 'Inconsistent grids, trend-chasing reels, and generic templates that make a thoughtful brand feel forgettable.',
    shift: 'We establish a distinctive art direction, editorial voice, and repeatable content architecture.',
  },
  {
    id: 'unmeasured-spend',
    number: '03',
    statement: 'Marketing budgets without measurable returns.',
    symptom: 'Boosting posts and running scattered agencies with no clarity on customer acquisition cost or contribution margin.',
    shift: 'Every rupee is tied to structured testing, clean attribution hygiene, and clear commercial accountability.',
  },
  {
    id: 'clicks-no-conversion',
    number: '04',
    statement: 'Ads that generate clicks but not conversions.',
    symptom: 'Cheap traffic landing on slow product pages that fail to build trust, answer buyer doubts, or close the cart.',
    shift: 'We align ad messaging directly with high-converting landing pages, social proof structure, and frictionless checkout.',
  },
  {
    id: 'unfocused-influencers',
    number: '05',
    statement: 'Influencer collaborations without a strategy.',
    symptom: 'One-off barter shoutouts with mismatched creators that produce vanity views instead of product demand.',
    shift: 'We design creator briefs, usage-right UGC pipelines, and whitelisted ad variations built to sell.',
  },
  {
    id: 'crowded-market',
    number: '06',
    statement: 'Brands struggling to stand out in crowded markets.',
    symptom: 'Competing on discounts against lookalike brands in India’s fast-growing D2C categories.',
    shift: 'We sharpen positioning and creative taste so customers choose your brand for its point of view, not a coupon code.',
  },
];

export type ServiceCategory = 'all' | 'acquisition' | 'brand-creative' | 'storefront-retention';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  focus: string;
  deliverables: string[];
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'performance-marketing',
    number: '01',
    title: 'Performance Marketing',
    category: 'acquisition',
    categoryLabel: 'Acquisition & Paid',
    summary: 'Meta Ads, Google Ads, campaign management and optimization.',
    focus: 'Structured media buying paired with high-velocity creative testing to acquire customers profitably across India.',
    deliverables: ['Meta & Instagram Paid Scaling', 'Google Search & Shopping', 'Creative Testing Sprints', 'Weekly Unit-Economics Reporting'],
    featured: true,
  },
  {
    id: 'social-media-management',
    number: '02',
    title: 'Social Media Management',
    category: 'brand-creative',
    categoryLabel: 'Brand & Creative',
    summary: 'Brand communication, content calendars and community engagement.',
    focus: 'Turning your Instagram and social channels into a living editorial storefront that earns attention daily.',
    deliverables: ['Monthly Content Architecture', 'Editorial Grid Art Direction', 'Reels & Carousel Systems', 'Active Community Management'],
  },
  {
    id: 'influencer-ugc',
    number: '03',
    title: 'Influencer & UGC Marketing',
    category: 'acquisition',
    categoryLabel: 'Acquisition & Paid',
    summary: 'Creator collaborations, UGC campaigns and product storytelling.',
    focus: 'Curating authentic Indian creators and scripting product-first UGC built for both organic trust and paid ads.',
    deliverables: ['Creator Scouting & Vetting', 'Hook-Driven UGC Scripting', 'Seeding & Launch Waves', 'Paid Whitelisting Rights'],
    featured: true,
  },
  {
    id: 'creative-strategy',
    number: '04',
    title: 'Creative Strategy & Production',
    category: 'brand-creative',
    categoryLabel: 'Brand & Creative',
    summary: 'Ad creatives, product photography, reels and video production.',
    focus: 'Scroll-stopping art direction and commercial product visuals designed specifically for modern mobile feeds.',
    deliverables: ['Studio Product Photography', 'Direct-Response Video Ads', 'Short-Form Reels Production', 'Static Ad Design Systems'],
    featured: true,
  },
  {
    id: 'brand-strategy',
    number: '05',
    title: 'Brand Strategy & Positioning',
    category: 'brand-creative',
    categoryLabel: 'Brand & Creative',
    summary: 'Brand identity, messaging and market differentiation.',
    focus: 'Clarifying what makes your consumer product unmistakable before scaling media spend into competitive categories.',
    deliverables: ['Category Positioning', 'Verbal Identity & Messaging', 'Visual Direction Guidelines', 'Launch Playbooks'],
  },
  {
    id: 'ecommerce-development',
    number: '06',
    title: 'E-commerce Website Development',
    category: 'storefront-retention',
    categoryLabel: 'Storefront & Retention',
    summary: 'Conversion-focused websites and online storefronts.',
    focus: 'Fast, mobile-first D2C storefronts engineered around clear merchandising, storytelling, and smooth checkout.',
    deliverables: ['Shopify & Custom Storefronts', 'Mobile-First Product Pages', 'Speed & Core UX Architecture', 'Analytics & Pixel Setup'],
  },
  {
    id: 'seo-content',
    number: '07',
    title: 'SEO & Content Marketing',
    category: 'acquisition',
    categoryLabel: 'Acquisition & Paid',
    summary: 'Organic discovery, search visibility and content strategy.',
    focus: 'Capturing high-intent category search demand so growth compounds beyond paid ad auctions.',
    deliverables: ['Collection & PDP SEO', 'Search-Led Editorial Content', 'Technical Site Hygiene', 'Category Keyword Architecture'],
  },
  {
    id: 'cro',
    number: '08',
    title: 'Conversion Rate Optimization',
    category: 'storefront-retention',
    categoryLabel: 'Storefront & Retention',
    summary: 'Landing page optimization and customer journey improvements.',
    focus: 'Diagnosing drop-offs from ad click to checkout to turn existing storefront traffic into more orders.',
    deliverables: ['Funnel & Heatmap Audits', 'Dedicated Ad Landing Pages', 'Cart & Offer Architecture', 'Structured A/B Experiments'],
  },
  {
    id: 'email-whatsapp',
    number: '09',
    title: 'Email & WhatsApp Marketing',
    category: 'storefront-retention',
    categoryLabel: 'Storefront & Retention',
    summary: 'Customer retention, remarketing and lifecycle campaigns.',
    focus: 'Automated WhatsApp and email flows built for Indian D2C shopping habits—from cart recovery to repeat purchase.',
    deliverables: ['WhatsApp Broadcast & Flows', 'Abandoned Cart Recovery', 'Post-Purchase Onboarding', 'VIP & Replenishment Cycles'],
  },
];

export interface IndustryItem {
  id: string;
  number: string;
  name: string;
  headline: string;
  description: string;
  playbooks: string[];
  image: {
    src: string;
    alt: string;
  };
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'fashion-apparel',
    number: '01',
    name: 'Fashion & Apparel',
    headline: 'Editorial desirability meets seasonal drop velocity.',
    description: 'From homegrown linen and streetwear labels to occasionwear and accessories, we pair lookbook-grade art direction with catalog-level paid acquisition.',
    playbooks: ['Drop Launch Campaigns', 'Styling Reels & Creator Lookbooks', 'Dynamic Catalog Retargeting'],
    image: MEDIA_ASSETS.fashionEditorial,
  },
  {
    id: 'beauty-skincare',
    number: '02',
    name: 'Beauty & Skincare',
    headline: 'Ingredient credibility translated into visual trust.',
    description: 'Clean skincare, personal care, and modern beauty brands require tactile product visuals, real-skin creator proof, and clear routine education.',
    playbooks: ['Texture & Formula Visuals', 'Routine-Led UGC & Tutorials', 'Replenishment Retention Flows'],
    image: MEDIA_ASSETS.skincareCampaign,
  },
  {
    id: 'food-beverage',
    number: '03',
    name: 'Food & Beverage',
    headline: 'Craveable storytelling built for trial and repeat.',
    description: 'Craft beverages, better-for-you snacks, specialty coffee, and pantry staples win when packaging pops on screen and first-order sampling converts to habit.',
    playbooks: ['High-Contrast Product Shoots', 'Trial-Pack Landing Pages', 'WhatsApp Reorder Campaigns'],
    image: MEDIA_ASSETS.foodBeverage,
  },
  {
    id: 'lifestyle-home',
    number: '04',
    name: 'Lifestyle & Home',
    headline: 'Turning everyday objects into aspirational interiors.',
    description: 'Ceramics, home fragrances, decor, and gifting brands thrive on atmosphere, editorial curation, and seasonal discovery across Instagram and Search.',
    playbooks: ['Styled Living Still Lifes', 'Festive & Gifting Funnels', 'High-Intent Search Discovery'],
    image: MEDIA_ASSETS.heroComposition,
  },
  {
    id: 'consumer-electronics',
    number: '05',
    name: 'Consumer Electronics',
    headline: 'Industrial design clarity with feature-led conversion.',
    description: 'Audio gear, wearables, and modern desk hardware need crisp product demonstration, comparison clarity, and creator review ecosystems.',
    playbooks: ['Feature Breakdown Ad Films', 'Tech Creator Collaborations', 'Conversion Landing Pages'],
    image: MEDIA_ASSETS.techLifestyle,
  },
  {
    id: 'health-wellness',
    number: '06',
    name: 'Health & Wellness',
    headline: 'Education-first funnels for daily consumer rituals.',
    description: 'Nutrition, modern Ayurveda, functional supplements, and fitness essentials succeed when brand credibility is clear and retention systems are disciplined.',
    playbooks: ['Trust-First PDP Architecture', 'Habit & Ritual Storytelling', 'Subscription & Refill Lifecycle'],
    image: MEDIA_ASSETS.wellnessStudio,
  },
];

export interface FrameworkStage {
  number: string;
  title: string;
  tagline: string;
  description: string;
  outputs: string[];
}

export const GROWTH_FRAMEWORK: FrameworkStage[] = [
  {
    number: '01',
    title: 'Discover',
    tagline: 'Understand the brand and audience.',
    description: 'We audit your product positioning, unit economics, storefront funnel, category competitors, and customer motivations before writing a single brief.',
    outputs: ['Category & Audience Audit', 'Funnel Leak Diagnosis', 'Offer & Margin Mapping'],
  },
  {
    number: '02',
    title: 'Position',
    tagline: 'Build the strategy and creative direction.',
    description: 'We define the sharp angle your brand owns, craft visual direction systems, script hooks, and structure the acquisition and retention roadmap.',
    outputs: ['Brand Messaging Angles', 'Visual & Ad Concept Direction', '90-Day Channel Plan'],
  },
  {
    number: '03',
    title: 'Activate',
    tagline: 'Launch campaigns and generate demand.',
    description: 'We execute across paid social, search, creator collaborations, organic content, and landing pages so every touchpoint speaks the same sharp language.',
    outputs: ['Paid & Creator Launches', 'Studio & UGC Production', 'Storefront & Lifecycle Go-Live'],
  },
  {
    number: '04',
    title: 'Optimize',
    tagline: 'Analyze performance and improve results.',
    description: 'We track hook retention, click-through behavior, conversion rates, and repeat purchase signals—iterating creative and spend with weekly discipline.',
    outputs: ['Creative Winner Iteration', 'CRO Funnel Refinements', 'Retention & LTV Expansion'],
  },
];

export type ShowcaseCategory =
  | 'all'
  | 'social'
  | 'product'
  | 'influencer'
  | 'advertising'
  | 'storytelling';

export interface ShowcaseProject {
  id: string;
  conceptLabel: string;
  category: Exclude<ShowcaseCategory, 'all'>;
  categoryName: string;
  title: string;
  sector: string;
  summary: string;
  objective: string;
  creativeDirection: string;
  deliverables: string[];
  aspectClass: string;
  gridSpanClass: string;
  image: {
    src: string;
    alt: string;
  };
}

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: 'concept-skincare-campaign',
    conceptLabel: 'Concept Study · Sample Work',
    category: 'product',
    categoryName: 'Product Campaigns',
    title: 'Solis Botanical — Tactile Serum Launch Direction',
    sector: 'Beauty & Skincare',
    summary: 'Sunlit travertine art direction pairing raw botanical texture macro shots with benefit-first product framing for paid and PDP use.',
    objective: 'Demonstrate how clean skincare packaging and texture photography can elevate perceived value while clarifying active benefits within three seconds.',
    creativeDirection: 'Warm natural afternoon light, unretouched travertine surfaces, and restrained editorial typography engineered to feel distinct from clinical white-background skincare ads.',
    deliverables: ['Hero Studio Still Lifes', 'Texture Macro Assets', 'PDP Visual Hierarchy', 'Meta Static Ad Suite'],
    aspectClass: 'aspect-[4/5] lg:aspect-auto lg:h-full',
    gridSpanClass: 'lg:col-span-5 lg:row-span-2',
    image: MEDIA_ASSETS.skincareCampaign,
  },
  {
    id: 'concept-fashion-influencer',
    conceptLabel: 'Concept Study · Sample Work',
    category: 'influencer',
    categoryName: 'Influencer Collaborations',
    title: 'Kala Linen — Architectural Courtyard Creator Series',
    sector: 'Fashion & Apparel',
    summary: 'Editorial creator lookbook framework shot in sunlit brutalist spaces designed for organic Instagram reels and whitelisted paid scaling.',
    objective: 'Replace generic indoor try-on hauls with location-led creator storytelling that positions an Indian apparel brand as design-forward.',
    creativeDirection: 'High-contrast afternoon shadows, terracotta architectural accents, and movement-led vertical frames built to hook within the first frame.',
    deliverables: ['Creator Art Direction Brief', 'Vertical Reel Storyboards', 'Whitelisted Paid Cutdowns', 'Lookbook Carousel System'],
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'lg:col-span-7',
    image: MEDIA_ASSETS.fashionEditorial,
  },
  {
    id: 'concept-beverage-social',
    conceptLabel: 'Concept Study · Sample Work',
    category: 'social',
    categoryName: 'Social Media Creatives',
    title: 'Roastline — Craft Cold Brew Social Identity',
    sector: 'Food & Beverage',
    summary: 'Graphic color-blocked packaging photography and modular social grid templates built for thumb-stopping feed recognition.',
    objective: 'Create a cohesive visual language for an emerging craft beverage and snack brand launching across urban Indian markets.',
    creativeDirection: 'Crisp overhead sunlight, layered limestone geometry, and burnt-orange-to-charcoal color discipline across product carousels and launch teasers.',
    deliverables: ['Instagram Grid System', 'Launch Teaser Sequences', 'Packaging Staging Guide', 'Trial-Offer Carousel Templates'],
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'lg:col-span-4',
    image: MEDIA_ASSETS.foodBeverage,
  },
  {
    id: 'concept-audio-advertising',
    conceptLabel: 'Concept Study · Sample Work',
    category: 'advertising',
    categoryName: 'Advertising Concepts',
    title: 'Monolith Audio — Industrial Design Ad System',
    sector: 'Consumer Electronics',
    summary: 'Minimalist direct-response ad concepts contrasting matte industrial product craft with crisp feature callouts.',
    objective: 'Show how consumer tech brands can advertise sound quality and build finish without cluttered spec-sheet banners.',
    creativeDirection: 'Directional studio rim lighting, brushed aluminum and terrazzo plinths, paired with single-benefit typographic ad overlays.',
    deliverables: ['Performance Static Variations', 'Feature-Led Hook Scripts', 'Comparison Landing Page Visuals', 'Retargeting Ad Angles'],
    aspectClass: 'aspect-[4/3]',
    gridSpanClass: 'lg:col-span-3',
    image: MEDIA_ASSETS.techLifestyle,
  },
  {
    id: 'concept-wellness-storytelling',
    conceptLabel: 'Concept Study · Sample Work',
    category: 'storytelling',
    categoryName: 'Brand Storytelling',
    title: 'Veda Rituals — Modern Apothecary Brand World',
    sector: 'Health & Wellness',
    summary: 'A full brand world concept uniting studio campaign photography, ritual storytelling, and retention communication.',
    objective: 'Bridge traditional Indian wellness ingredients with a calm, contemporary aesthetic tailored to modern D2C consumers.',
    creativeDirection: 'Daylit brick-and-concrete studio environments, apothecary amber glass, woven natural textiles, and clear educational copywriting.',
    deliverables: ['Brand World Visual Guide', 'Founder & Ritual Film Direction', 'Homepage Editorial Layout', 'Post-Purchase Welcome Series'],
    aspectClass: 'aspect-[16/9]',
    gridSpanClass: 'lg:col-span-12',
    image: MEDIA_ASSETS.wellnessStudio,
  },
];

export interface WhyPoint {
  number: string;
  title: string;
  description: string;
}

export const WHY_INFLURUNNER: WhyPoint[] = [
  {
    number: '01',
    title: 'Creative thinking backed by performance data.',
    description: 'We do not separate art directors from media buyers. Every visual hook, landing page, and reel is informed by what earns attention and converts.',
  },
  {
    number: '02',
    title: 'Integrated marketing execution.',
    description: 'Paid ads, social identity, creator UGC, storefront CRO, and WhatsApp retention operate under one unified strategy—never fragmented vendors.',
  },
  {
    number: '03',
    title: 'Creator and influencer network.',
    description: 'Direct relationships with authentic regional and national creators across India who understand modern consumer storytelling.',
  },
  {
    number: '04',
    title: 'Transparent marketing approach.',
    description: 'Clear roadmaps, honest diagnostics, direct ad-account ownership, and plain-spoken reporting with zero vanity fluff.',
  },
  {
    number: '05',
    title: 'Strategies designed around individual brands.',
    description: 'No recycled agency playbooks. We build around your product margins, category dynamics, AOV, and growth stage.',
  },
  {
    number: '06',
    title: 'Focus on measurable business outcomes.',
    description: 'Attention is the opening move. Our north star is qualified demand, storefront conversion, and sustainable repeat customers.',
  },
];

export const BUDGET_OPTIONS = [
  'Pre-launch / Planning Stage',
  'Under ₹1 Lakh / month',
  '₹1 Lakh – ₹3 Lakhs / month',
  '₹3 Lakhs – ₹7 Lakhs / month',
  '₹7 Lakhs – ₹15 Lakhs / month',
  '₹15 Lakhs+ / month',
];

export const INDUSTRY_SELECT_OPTIONS = [
  'Fashion & Apparel',
  'Beauty & Skincare',
  'Food & Beverage',
  'Lifestyle & Home',
  'Consumer Electronics',
  'Health & Wellness',
  'Other Consumer / D2C Brand',
];
