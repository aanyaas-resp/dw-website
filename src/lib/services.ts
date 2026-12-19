export type Service = {
  slug: string;
  title: string;
  intro: string;
  description: string[];
  deliverables: string[];
  process: { step: string; text: string }[];
  image: string;
};

// Used by the home page service cards, the "What we do" pills and the /services/[slug] pages.
export const services: Service[] = [
  {
    slug: "brand-identity",
    image: "/images/services/brand-strategy.webp",
    title: "Brand Identity",
    intro: "A visual identity that is distinct, consistent and ready for every touchpoint.",
    description: [
      "We build brands that people remember. From naming and logo systems to colour, typography and brand guidelines, every element is designed to work together.",
      "The result is an identity your team can use confidently across print, digital, packaging and on-ground experiences.",
    ],
    deliverables: ["Logo and wordmark design", "Colour and typography system", "Brand guidelines", "Templates and collateral"],
    process: [
      { step: "Discover", text: "We learn your story, audience and competitors." },
      { step: "Design", text: "We explore directions and refine the strongest one." },
      { step: "Deliver", text: "You receive production-ready files and a guidelines book." },
    ],
  },
  {
    slug: "brand-activation",
    image: "/images/services/influencer-marketing.webp",
    title: "Brand Activation",
    intro: "Campaigns and experiences that move people from awareness to action.",
    description: [
      "Activation turns a brand promise into something people can see, touch and share. We plan and run events, pop-ups, influencer programmes and digital moments.",
      "Every activation is measured against clear goals so you know what worked and what to do next.",
    ],
    deliverables: ["Campaign concepts", "Event and pop-up planning", "Influencer partnerships", "Performance reporting"],
    process: [
      { step: "Plan", text: "We set goals, audiences and the core message." },
      { step: "Activate", text: "We produce and run the campaign across channels." },
      { step: "Measure", text: "We report results and recommend the next move." },
    ],
  },
  {
    slug: "website-development",
    image: "/images/services/website-development.webp",
    title: "Website Development",
    intro: "Fast, search-friendly websites designed to convert visitors into clients.",
    description: [
      "We design and build websites in Next.js and modern tooling, focused on speed, accessibility and clear calls to action.",
      "Every site is optimised for search and performance from day one, so it is ready to grow with your business.",
    ],
    deliverables: ["UX and UI design", "Responsive development", "SEO and performance setup", "Analytics and CRM integration"],
    process: [
      { step: "Strategy", text: "We map the user journey and the content you need." },
      { step: "Build", text: "We design and develop in short, reviewed sprints." },
      { step: "Launch", text: "We test, launch and monitor the site after go-live." },
    ],
  },
  {
    slug: "brand-strategy",
    image: "/images/services/brand-strategy.webp",
    title: "Brand Strategy",
    intro: "A clear positioning and roadmap that gives your brand direction.",
    description: [
      "Strategy is the foundation of everything we do. We define your positioning, messaging and the long-term plan that keeps every decision on track.",
      "We combine market research with creative thinking, so the strategy is both practical and inspiring.",
    ],
    deliverables: ["Market and competitor research", "Positioning and messaging", "Brand roadmap", "Go-to-market plan"],
    process: [
      { step: "Research", text: "We study your market, customers and competitors." },
      { step: "Position", text: "We define what makes your brand different." },
      { step: "Roadmap", text: "We build the plan and the milestones to deliver it." },
    ],
  },
  {
    slug: "video-production",
    image: "/images/services/social-media-marketing.webp",
    title: "Video Production",
    intro: "Short-form and long-form video that tells your story with energy.",
    description: [
      "From concept to edit, we produce videos for social, web and campaigns. We handle scripting, shooting, editing and motion graphics.",
      "Every video is shot for its platform, so reels, stories and brand films all feel native and engaging.",
    ],
    deliverables: ["Scripting and storyboards", "Shooting and direction", "Editing and motion graphics", "Platform-ready exports"],
    process: [
      { step: "Concept", text: "We pitch the idea and write the script." },
      { step: "Shoot", text: "We plan locations, talent and the shot list." },
      { step: "Edit", text: "We cut, grade and deliver platform-ready versions." },
    ],
  },
  {
    slug: "integrated-marketing",
    image: "/images/services/digital-marketing.webp",
    title: "Integrated Marketing",
    intro: "One plan that brings social, search, paid and PR together.",
    description: [
      "Integrated marketing makes every channel work toward the same goal. We align content, paid media, SEO and PR into one plan with shared reporting.",
      "You get a single partner, a single budget view and results that build on each other.",
    ],
    deliverables: ["Channel plan and calendar", "Paid social and search", "SEO and content", "PR and press outreach"],
    process: [
      { step: "Align", text: "We agree the goals and the budget across channels." },
      { step: "Run", text: "We launch coordinated campaigns on every platform." },
      { step: "Optimise", text: "We review results weekly and shift spend to what works." },
    ],
  },
  {
    slug: "sustainable-sourcing",
    image: "/images/services/sustainable-sourcing.webp",
    title: "Sustainable Sourcing",
    intro: "Brand storytelling for responsible sourcing and transparent supply chains.",
    description: [
      "We help brands explain where their products come from and why it matters, in a way customers trust.",
      "From supplier stories to sustainability reports, we turn responsible practice into credible communication.",
    ],
    deliverables: ["Supplier and origin stories", "Sustainability content", "Impact reports", "Campaign creative"],
    process: [
      { step: "Listen", text: "We learn the real practices behind the product." },
      { step: "Tell", text: "We write and design stories that are accurate and clear." },
      { step: "Share", text: "We publish across web, social and press." },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
