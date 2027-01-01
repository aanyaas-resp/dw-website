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
      title: "One identity across the whole guest experience",
      summary:
        "One look that runs from the team's uniforms down to the table details. A deep green, cream and gold palette ties every touchpoint together.",
      highlights: [
        "Emblem and wordmark",
        "Uniforms for nine team roles",
        "Table mats and aprons",
      ],
      images: [
        "/images/case-studies/vione/uniforms/blazer-hero.webp",
        "/images/case-studies/vione/uniforms/sales-rep.webp",
        "/images/case-studies/vione/accessories/table-mat-1.webp",
        "/images/case-studies/vione/accessories/apron.webp",
      ],
      url: "https://drive.google.com/drive/folders/1C7aT6xccyIA1yZdoSUuj5qbOryaKugys?usp=sharing",
      linkLabel: "View project assets",
    },
    {
      client: "Oradina",
      title: "A jewellery storefront that puts the pieces first",
      summary:
        "The online shop puts gold and sterling-silver collections front and centre, with sharp product photos and easy category browsing.",
      highlights: [
        "Fine-jewellery positioning",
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
      title: "Sapphire jewellery with a modern heirloom feel",
      summary:
        "A California jewellery brand built around sapphires and pieces for big moments, shown through a clean, editorial online shop.",
      highlights: [
        "Sapphire-led collections",
        "California-made craftsmanship",
        "Custom jewellery experience",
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
      title: "A website that helps patients across India find the right treatment",
      summary:
        "Image Clinic wanted people across India to understand its treatments easily. We organised the information into a site that's simple to browse, and kept the clinic's existing look throughout.",
      highlights: [
        "Nationwide service discovery",
        "Clear treatment information",
        "Brand-aligned website design",
        "Mobile-friendly enquiries",
      ],
      images: ["/images/case-studies/image-clinic.webp"],
    },
  ],
};
