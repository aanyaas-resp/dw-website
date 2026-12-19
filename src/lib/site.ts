export const site = {
  name: "Digital World by T",
  shortName: "DW by T",
  phone: "+91 88878 13257",
  phoneHref: "+918887813257",
  whatsapp: "918887813257",
  email: "hello@digitalworldbyt.com",
  year: new Date().getFullYear(),
  social: {
    instagram: "https://www.instagram.com/digitalworldbyt/",
    facebook: "https://facebook.com/",
    youtube: "https://youtube.com/",
    linkedin: "https://linkedin.com/",
  },
};

export function getWhatsAppUrl(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}
