export type CaseStudy = {
  client: string;
  title: string;
  summary: string;
  highlights: string[];
  images: string[];
  url?: string;
  linkLabel?: string;
};

// Keyed by service slug. Shown on the matching /services/[slug] page.
export const caseStudies: Record<string, CaseStudy[]> = {
  "brand-identity": [
    {
      client: "Vione Banquet · Akshardham",
      title: "One identity across the guest experience",
      summary:
        "A hospitality identity carried from team uniforms to table details, using a deep green, cream and gold palette to keep every touchpoint connected.",
      highlights: [
        "Emblem and wordmark",
        "Uniforms for nine team roles",
        "Table mats and aprons",
      ],
      images: [
        "/images/case/vione/uniforms/blazer-hero.webp",
        "/images/case/vione/uniforms/sales-rep.webp",
        "/images/case/vione/accessories/table-mat-1.webp",
        "/images/case/vione/accessories/apron.webp",
      ],
      url: "https://drive.google.com/drive/folders/1C7aT6xccyIA1yZdoSUuj5qbOryaKugys?usp=sharing",
      linkLabel: "View project assets",
    },
    {
      client: "Oradina",
      title: "A fine-jewelry storefront built around the pieces",
      summary:
        "The storefront brings gold and sterling-silver collections into a clear shopping experience, with product photography and category-led browsing at the centre.",
      highlights: [
        "Fine-jewelry positioning",
        "Gold and sterling-silver collections",
        "Category-led product discovery",
      ],
      images: [
        "https://oradina.com/cdn/shop/files/hero_desktop.png?v=1792459315&width=1200",
      ],
      url: "https://oradina.com/",
      linkLabel: "Visit Oradina",
    },
    {
      client: "Porter Gulch",
      title: "Sapphire jewelry with a modern-heirloom point of view",
      summary:
        "A California jewelry brand centred on distinctive sapphires and pieces for meaningful moments, presented through an editorial e-commerce experience.",
      highlights: [
        "Sapphire-led collections",
        "California-made craftsmanship",
        "Custom jewelry experience",
      ],
      images: [
        "https://portergulch.com/cdn/shop/files/Copy_of_20230111_PorterGulch_ABatz-9084_1_1_1.jpg?v=1791533913&width=1200",
      ],
      url: "https://portergulch.com/",
      linkLabel: "Visit Porter Gulch",
    },
  ],
  "website-development": [
    {
      client: "Image Clinic",
      title: "A website built to reach patients across India",
      summary:
        "Image Clinic needed a clear way to present its services to people across India. We organized its treatment information into an easy-to-navigate website and carried the clinic's existing visual identity through the experience.",
      highlights: [
        "Nationwide service discovery",
        "Clear treatment information",
        "Brand-aligned website design",
        "Mobile-friendly enquiries",
      ],
      images: ["/images/case/image2.webp"],
    },
  ],
};
