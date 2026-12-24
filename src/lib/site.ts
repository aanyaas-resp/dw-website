export const site = {
  name: "Digital World",
  shortName: "Digital World",
  phone: "+91 88878 13257",
  phoneHref: "+918887813257",
  whatsapp: "918887813257",
  email: "admin@digitalworldbyt.in",
  year: new Date().getFullYear(),
  social: {
    instagram: "https://www.instagram.com/digitalworldbyt/",
    linkedin: "https://www.linkedin.com/in/tanya-narula-972a64211/",
  },
};

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
