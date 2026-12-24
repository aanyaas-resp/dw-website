export type WorkShowcase = {
  slug: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
  summary: string;
  challenge: string;
  approach: string;
  deliverables: string[];
  layout: string;
  wide: boolean;
};

export const workShowcases: WorkShowcase[] = [
  {
    slug: "personal-care-packaging",
    title: "Personal-care packaging concept",
    category: "Packaging & brand identity",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Personal-care product packaging",
    summary:
      "A demo concept for a personal-care line, pairing a distinct shelf presence with clear product storytelling.",
    challenge:
      "Help shoppers recognize the product range and understand its key benefits at a glance.",
    approach:
      "Build a cohesive packaging direction around a restrained palette, clear typography, and a consistent label hierarchy.",
    deliverables: [
      "Packaging direction",
      "Visual identity exploration",
      "Product launch creative",
    ],
    layout: "col-span-2 row-span-2",
    wide: true,
  },
  {
    slug: "ecommerce-storefront",
    title: "E-commerce storefront concept",
    category: "Website design",
    image:
      "https://images.unsplash.com/photo-1542744095-291d1f67b221?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "E-commerce website displayed on a laptop",
    summary:
      "A demo storefront concept designed to make browsing a product range feel simple and engaging.",
    challenge:
      "Make product discovery and the path from browsing to purchase easy to follow.",
    approach:
      "Organize the experience around clear categories, focused product imagery, and direct calls to action.",
    deliverables: [
      "Storefront structure",
      "Responsive page direction",
      "Product discovery flow",
    ],
    layout: "",
    wide: false,
  },
  {
    slug: "wellness-product-branding",
    title: "Wellness product branding concept",
    category: "Packaging & brand identity",
    image:
      "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Organic wellness product packaging",
    summary:
      "A demo visual direction for a wellness range that brings product information and natural cues together.",
    challenge:
      "Give a multi-product range a recognizable visual language without obscuring useful product details.",
    approach:
      "Use consistent packaging elements and a calm editorial style that can extend across product types.",
    deliverables: [
      "Packaging system",
      "Product range styling",
      "Social launch assets",
    ],
    layout: "",
    wide: false,
  },
  {
    slug: "beauty-brand-identity",
    title: "Beauty brand identity concept",
    category: "Brand identity",
    image:
      "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Beauty product brand photography",
    summary:
      "A demo identity direction for a beauty label, shaped to feel polished across product and digital touchpoints.",
    challenge:
      "Create a distinctive visual foundation that remains consistent from product photography to campaign creative.",
    approach:
      "Pair a refined typographic approach with a flexible color and image direction for future launches.",
    deliverables: [
      "Identity direction",
      "Art direction",
      "Campaign visual toolkit",
    ],
    layout: "",
    wide: false,
  },
  {
    slug: "interior-brand-experience",
    title: "Interior brand experience concept",
    category: "Brand experience",
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Contemporary living room interior",
    summary:
      "A demo brand experience concept connecting an interior space with the way it is presented online.",
    challenge:
      "Translate the character of a physical space into a consistent visual story for digital audiences.",
    approach:
      "Lead with thoughtful imagery and a clear content hierarchy that keeps the space and its details in focus.",
    deliverables: [
      "Visual storytelling direction",
      "Digital content structure",
      "Launch communication",
    ],
    layout: "",
    wide: false,
  },
  {
    slug: "digital-brand-system",
    title: "Digital brand system concept",
    category: "Brand identity",
    image:
      "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Brand identity design displayed on a desktop computer",
    summary:
      "A demo digital identity system for keeping a brand's visual language consistent across online touchpoints.",
    challenge:
      "Make the brand recognizable across web pages, campaign graphics, and everyday content.",
    approach:
      "Define repeatable visual elements and adaptable layouts that work together across screen sizes.",
    deliverables: [
      "Digital identity direction",
      "Campaign layout system",
      "Reusable content templates",
    ],
    layout: "",
    wide: false,
  },
  {
    slug: "website-experience",
    title: "Website experience concept",
    category: "Website development",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Website development workspace",
    summary:
      "A demo website concept focused on presenting a business clearly across desktop and mobile.",
    challenge:
      "Help visitors quickly understand the offer and find the next useful step.",
    approach:
      "Combine straightforward navigation, responsive layouts, and focused calls to action.",
    deliverables: [
      "Page structure",
      "Responsive design direction",
      "Development concept",
    ],
    layout: "",
    wide: false,
  },
  {
    slug: "marketing-analytics",
    title: "Digital growth campaign concept",
    category: "Digital marketing",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1600&q=85",
    imageAlt: "Digital marketing analytics dashboard",
    summary:
      "A demo campaign concept showing how clear messaging and measurable goals can work together.",
    challenge:
      "Connect campaign content to useful objectives without relying on unsupported performance claims.",
    approach:
      "Set a clear message, audience, and measurement plan before adapting creative for each channel.",
    deliverables: [
      "Campaign message direction",
      "Channel content plan",
      "Measurement framework",
    ],
    layout: "col-span-2",
    wide: true,
  },
];

export function getWorkShowcase(slug: string) {
  return workShowcases.find((showcase) => showcase.slug === slug);
}
