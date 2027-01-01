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
    intro: "A visual identity that looks right everywhere your brand shows up.",
    description: [
      "We design names, logos, colours and typefaces that feel like you. Everything is built to work together, from a business card to a shop sign.",
      "You get a clear guidelines book, so your team can use the brand with confidence on print, screens and packaging.",
    ],
    deliverables: ["Logo and wordmark design", "Colour and typography system", "Brand guidelines", "Templates and collateral"],
    process: [
      { step: "Discover", text: "We spend time getting to know your story, your customers and your competitors." },
      { step: "Design", text: "We sketch a few directions and refine the one that fits best." },
      { step: "Deliver", text: "You get final files and a simple guidelines book you can share with anyone." },
    ],
  },
  {
    slug: "brand-activation",
    image: "/images/services/influencer-marketing.webp",
    title: "Brand Activation",
    intro: "Events and campaigns that get people talking and acting.",
    description: [
      "A brand promise only counts when people can see it, touch it and share it. We plan and run events, pop-ups, influencer campaigns and other moments that bring your brand to life.",
      "We check every activation against clear goals, so you know what worked and what to try next.",
    ],
    deliverables: ["Campaign concepts", "Event and pop-up planning", "Influencer partnerships", "Performance reporting"],
    process: [
      { step: "Plan", text: "We agree on the goal, the audience and the one message to focus on." },
      { step: "Activate", text: "We produce the event or campaign and run it on the right channels." },
      { step: "Measure", text: "We share the results and suggest what to do next." },
    ],
  },
  {
    slug: "website-development",
    image: "/images/services/website-development.webp",
    title: "Website Development",
    intro: "Fast, clear websites that turn visitors into enquiries.",
    description: [
      "We build websites with Next.js and modern tools, with speed, accessibility and easy-to-find next steps in mind.",
      "Search and performance are built in from the start, so the site can grow with your business without a rebuild.",
    ],
    deliverables: ["UX and UI design", "Responsive development", "SEO and performance setup", "Analytics and CRM integration"],
    process: [
      { step: "Strategy", text: "We work out what your visitors need and what the site should say." },
      { step: "Build", text: "We design and develop in short steps and review each one with you." },
      { step: "Launch", text: "We test everything, launch, and keep an eye on the site after go-live." },
    ],
  },
  {
    slug: "brand-strategy",
    image: "/images/services/brand-strategy.webp",
    title: "Brand Strategy",
    intro: "Clear positioning and a roadmap, so every decision points the same way.",
    description: [
      "Strategy comes first. We work out what makes your brand different, what to say and where you want to be in a few years, then keep every decision on track with that plan.",
      "We mix market research with creative thinking, so the plan is practical and still exciting to work on.",
    ],
    deliverables: ["Market and competitor research", "Positioning and messaging", "Brand roadmap", "Go-to-market plan"],
    process: [
      { step: "Research", text: "We look closely at your market, your customers and your competitors." },
      { step: "Position", text: "We pin down what makes your brand stand out." },
      { step: "Roadmap", text: "We turn that into a plan with clear milestones." },
    ],
  },
  {
    slug: "video-production",
    image: "/images/services/social-media-marketing.webp",
    title: "Video Production",
    intro: "Videos that tell your story, whether it's a reel or a full brand film.",
    description: [
      "We take a video from idea to finished cut. That includes scripting, shooting, editing and motion graphics for social, web and campaigns.",
      "Each video is made for the platform it's going to, so reels, stories and longer films feel natural where people watch them.",
    ],
    deliverables: ["Scripting and storyboards", "Shooting and direction", "Editing and motion graphics", "Platform-ready exports"],
    process: [
      { step: "Concept", text: "We pitch the idea and write the script together." },
      { step: "Shoot", text: "We plan the locations, the people on screen and the shot list." },
      { step: "Edit", text: "We cut, colour-grade and export a version for each platform." },
    ],
  },
  {
    slug: "integrated-marketing",
    image: "/images/services/digital-marketing.webp",
    title: "Integrated Marketing",
    intro: "Social, search, paid ads and PR working together under one plan.",
    description: [
      "When every channel pushes toward the same goal, your marketing stops feeling scattered. We line up content, paid ads, SEO and PR under one plan with shared reporting.",
      "You work with one team, see one budget, and build on results that make the next campaign stronger.",
    ],
    deliverables: ["Channel plan and calendar", "Paid social and search", "SEO and content", "PR and press outreach"],
    process: [
      { step: "Align", text: "We agree on the goals and the budget across every channel." },
      { step: "Run", text: "We launch campaigns together on each platform." },
      { step: "Optimise", text: "We check results every week and move spend to what's working." },
    ],
  },
  {
    slug: "sustainable-sourcing",
    image: "/images/services/sustainable-sourcing.webp",
    title: "Sustainable Sourcing",
    intro: "Telling the story behind responsible sourcing, honestly and clearly.",
    description: [
      "Customers increasingly want to know where a product comes from. We help brands explain their sourcing in plain, honest language that earns trust.",
      "From supplier stories to impact reports, we turn good practice into communication people believe.",
    ],
    deliverables: ["Supplier and origin stories", "Sustainability content", "Impact reports", "Campaign creative"],
    process: [
      { step: "Listen", text: "We learn what actually happens behind the product." },
      { step: "Tell", text: "We write and design stories that are accurate and easy to follow." },
      { step: "Share", text: "We publish them across web, social and press." },
    ],
  },
];

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
