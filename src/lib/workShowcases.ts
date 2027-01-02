export type Tone = "dark" | "pink" | "soft" | "mist";
export type WorkShowcaseLink = {
  label: string;
  url: string;
  kind: "instagram" | "pinterest" | "website" | "project";
};
export type WorkShowcaseEmbed = {
  title: string;
  src: string;
  layout: "wide" | "portrait";
};

export type WorkShowcase = {
  slug: string;
  name: string; // brand name shown on the card and page
  image?: string;
  category: string;
  links: WorkShowcaseLink[];
  headline: string;
  summary: string;
  challenge?: string;
  approach: string;
  outcome: string;
  deliverables: string[];
  showcase?: { title: string; embeds: WorkShowcaseEmbed[] };
  results?: { label: string; value: string }[];
  note?: string;
  tone: Tone;
  span: string;
};

// Colour per tone, shared by the homepage grid and the case-study pages.
export const toneClass: Record<Tone, string> = {
  dark: "bg-zinc-950 text-white",
  pink: "bg-pink-brand text-zinc-900",
  soft: "bg-pink-soft text-zinc-900",
  mist: "bg-mist text-zinc-900",
};

export const workShowcases: WorkShowcase[] = [
  {
    slug: "vione",
    name: "VIONE",
    image: "/images/ourwork/c5d3c134-5675-455d-babf-8a43850935e7.jpg",
    category: "Luxury hospitality · Weddings & events",
    links: [
      {
        label: "Branding project",
        url: "https://drive.google.com/file/d/13oTlD_2oEdaDdwcvGxW5mZm-P1SmV_I1/view?usp=sharing",
        kind: "project",
      },
      { label: "Instagram", url: "https://www.instagram.com/vioneconvention/", kind: "instagram" },
    ],
    showcase: {
      title: "VIONE brand showcase",
      embeds: [
        {
          title: "VIONE branding project assets",
          src: "https://drive.google.com/file/d/13oTlD_2oEdaDdwcvGxW5mZm-P1SmV_I1/preview",
          layout: "wide",
        },
      ],
    },
    headline: "From brand building to booked events",
    summary:
      "An end-to-end growth story connecting VIONE Convention's premium identity with wedding enquiries and potential bookings.",
    challenge:
      "VIONE needed more than social media visibility: a premium brand identity, the right wedding audience, quality enquiries and a path to confirmed bookings.",
    approach:
      "We connected branding, content, social media and paid advertising into one growth strategy, guiding potential clients from discovery through follow-ups and venue visits.",
    outcome:
      "VIONE built a stronger digital presence and a structured path from audience interest to business enquiries and potential bookings.",
    deliverables: [
      "Branding and luxury-focused positioning",
      "Content on weddings, décor, venue experiences, food and hospitality",
      "Social media strategy, creative direction, reels and campaigns",
      "Targeted Meta performance campaigns",
      "Wedding and event lead generation",
      "Funnel building, follow-ups, venue visits and booking conversion",
    ],
    tone: "dark",
    span: "col-span-2 row-span-3 md:col-span-6 md:row-span-4",
  },
  {
    slug: "cetaphil",
    name: "Cetaphil",
    image: "/images/ourwork/202cb4ce832ecb202c89cd789ee1906e.jpg",
    category: "Skincare · PR & influencer marketing",
    links: [
      { label: "Pinterest", url: "https://pin.it/4lXlAKbPY", kind: "pinterest" },
      {
        label: "Campaign reel 1",
        url: "https://www.instagram.com/reel/DBS4L_8sQbw/",
        kind: "instagram",
      },
      {
        label: "Campaign reel 2",
        url: "https://www.instagram.com/reel/DX57nnHyoem/",
        kind: "instagram",
      },
    ],
    showcase: {
      title: "Featured Cetaphil campaign reels",
      embeds: [
        {
          title: "Cetaphil campaign reel",
          src: "https://www.instagram.com/reel/DBS4L_8sQbw/embed",
          layout: "portrait",
        },
        {
          title: "Cetaphil skincare reel",
          src: "https://www.instagram.com/reel/DX57nnHyoem/embed",
          layout: "portrait",
        },
      ],
    },
    headline: "PR, influencers and dermatologist-led trust",
    summary:
      "We managed PR, influencer marketing and dermatologist-led campaigns to strengthen brand credibility and create meaningful consumer connections.",
    challenge:
      "Make skincare communication more relatable and trustworthy while strengthening brand credibility and consumer connection.",
    approach:
      "We combined strategic creator partnerships, expert endorsements and creative content to make skincare communication engaging and audience-friendly.",
    outcome:
      "Influencer voices, PR and professional expertise worked together to strengthen Cetaphil's digital presence, brand trust and visibility.",
    deliverables: [
      "Creator outreach, collaboration and campaign coordination",
      "PR campaigns and influencer-led brand amplification",
      "Dermatologist-led content for product credibility and skincare awareness",
      "Standout, audience-friendly creative reels",
      "Brand trust and visibility across digital channels",
    ],
    tone: "pink",
    span: "col-span-2 row-span-3 md:col-span-6 md:row-span-4",
  },
  {
    slug: "oradina",
    name: "Oradina",
    image: "/images/ourwork/ordina.png",
    category: "Fine jewellery · Social media",
    links: [
      { label: "Official website", url: "https://oradina.com/", kind: "website" },
      { label: "Instagram", url: "https://www.instagram.com/oradina/", kind: "instagram" },
    ],
    headline: "A digital presence as considered as the jewellery",
    summary:
      "We built a premium digital presence for this New York fine jewellery brand, reflecting the craftsmanship and elegance of its timeless solid-gold pieces.",
    challenge:
      "Make Oradina's online identity communicate the same craftsmanship, elegance and timeless quality as its fine jewellery.",
    approach:
      "We used consistent brand positioning, premium product-focused content and aspirational storytelling around craftsmanship, collections and everyday styling.",
    outcome:
      "Oradina's digital brand experience was shaped to communicate elegance, quality and timeless value, while creating stronger connections with jewellery lovers.",
    deliverables: [
      "Luxury brand positioning and visual communication",
      "Premium product-focused content strategy and creation",
      "Social media management, creatives and reels",
      "Collection and product storytelling",
      "Audience engagement",
    ],
    tone: "soft",
    span: "col-span-2 md:col-span-12 md:row-span-2",
  },
  {
    slug: "isaac-luxe",
    name: "Isaac Luxe",
    image: "/images/ourwork/isaac-luxe-campaign.png",
    category: "Performance marketing · Lead generation",
    links: [
      { label: "Instagram", url: "https://www.instagram.com/isaacluxe/", kind: "instagram" },
    ],
    headline: "Doubling the budget and growing the leads",
    summary:
      "After promising February 2025 campaign performance, we scaled the budget by over 2× in March and generated approximately 47% more leads.",
    challenge:
      "Expand campaign investment to reach a larger audience and generate more leads while maintaining acquisition momentum.",
    approach:
      "We used performance-led optimisation and strategic budget allocation to scale the campaigns. Cost per lead rose as spend expanded, while lead volume continued to grow.",
    outcome:
      "Campaign spend scaled 2.01× from February to March 2025, with lead volume increasing approximately 47%.",
    deliverables: [
      "Meta campaign strategy",
      "Budget allocation",
      "Lead generation campaigns",
      "Performance optimisation",
    ],
    results: [
      { label: "Budget scaled", value: "2X" },
      { label: "Lead volume growth", value: "+47%" },
      { label: "February spend", value: "₹11.62L · CPL ₹123.53 · ~9,410 leads" },
      { label: "March spend", value: "₹23.39L · CPL ₹169.34 · ~13,814 leads" },
    ],
    note: "Lead volumes are estimates, calculated from total spend and the reported cost per lead.",
    tone: "mist",
    span: "col-span-1 md:col-span-4 md:row-span-2",
  },
  {
    slug: "orriva",
    name: "Orriva",
    image: "/images/ourwork/STICKER_DESIGN_png_2.png",
    category: "Luxury celebrations · Branding & performance",
    links: [
      {
        label: "Branding project",
        url: "https://drive.google.com/drive/folders/1D09HJGE5DZlakLRsUvWsMxPU372btNsg",
        kind: "project",
      },
      { label: "Instagram", url: "https://www.instagram.com/orrivabylotus/", kind: "instagram" },
    ],
    showcase: {
      title: "ORRIVA branding showcase",
      embeds: [
        {
          title: "ORRIVA branding project assets",
          src: "https://drive.google.com/embeddedfolderview?id=1D09HJGE5DZlakLRsUvWsMxPU372btNsg#grid",
          layout: "wide",
        },
      ],
    },
    headline: "From brand building to bookings",
    summary:
      "An end-to-end digital growth journey, from building Orriva's luxury identity to attracting high-intent enquiries and conversions.",
    challenge:
      "Turn brand visibility into quality leads, venue visits and confirmed celebration bookings.",
    approach:
      "We combined strategic branding, content marketing, social media management and performance marketing in a funnel from discovery to booking.",
    outcome:
      "Orriva's digital presence was structured to move potential customers from discovering the brand to enquiries, venue visits and celebrations.",
    deliverables: [
      "Brand building and positioning",
      "Social media strategy and management",
      "Creative direction and content marketing",
      "Meta performance marketing and audience targeting",
      "Lead generation",
      "Marketing funnel and conversion strategy",
    ],
    tone: "dark",
    span: "col-span-1 md:col-span-4 md:col-start-3 md:row-span-2",
  },
  {
    slug: "jasmine-park",
    name: "Jasmine Park",
    category: "Real estate · Lifestyle storytelling",
    links: [
      {
        label: "Instagram",
        url: "https://www.instagram.com/jasminepark_bouskoura/",
        kind: "instagram",
      },
      { label: "Pinterest", url: "https://pin.it/62s2A6jBP", kind: "pinterest" },
    ],
    headline: "A premium digital experience for a property brand",
    summary:
      "We transformed Jasmine Park Bouskoura's vision into a premium digital experience, using lifestyle-led storytelling to connect with potential homebuyers.",
    challenge:
      "Build a strong identity for the project, highlight its unique offerings and connect with potential homebuyers—not just showcase properties.",
    approach:
      "We translated the client's vision into content strategy, social media management, creative direction and lifestyle-led storytelling.",
    outcome:
      "The digital communication focused on what the client wanted, what the brand needed and a premium experience for prospective homebuyers.",
    deliverables: [
      "Social media management",
      "Content strategy",
      "Creative direction",
      "Brand positioning and digital marketing",
    ],
    tone: "pink",
    span: "col-span-1",
  },
  {
    slug: "potenza-wellness",
    name: "Potenza Wellness",
    image: "/images/ourwork/pontenza.png",
    category: "Wellness · Influencer & performance marketing",
    links: [
      {
        label: "Instagram",
        url: "https://www.instagram.com/potenzawellness/",
        kind: "instagram",
      },
    ],
    headline: "Influencers, performance and a new website",
    summary:
      "Influencer campaigns, social and performance marketing, and a new website built around Potenza Wellness's digital identity.",
    approach:
      "We curated influencer collaborations to build awareness, credibility and trust. Strategic content and performance campaigns included a Dr. Jay reel that generated enquiries from as far away as London.",
    outcome:
      "The new website reflects Potenza's brand positioning, showcases its services and gives prospective clients a seamless digital experience.",
    deliverables: [
      "Influencer marketing and creator partnerships",
      "Social media and performance marketing",
      "Strategic content planning and creative storytelling",
      "Dr. Jay reel campaign that generated enquiries from London",
      "Website design and development",
    ],
    tone: "soft",
    span: "col-span-1 md:col-span-4 md:col-start-7 md:row-span-2",
  },
];

export function getWorkShowcase(slug: string) {
  return workShowcases.find((item) => item.slug === slug);
}
