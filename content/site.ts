export type NavigationItem = {
  label: string;
  href: string;
};

export type SiteConfig = {
  name: string;
  shortName: string;
  description: string;
  location: string;
  areaServed: string[];
  instagram: string;
  tiktok: string;
  facebook: string;
  youtube: string;
  linktree: string;
  navigation: NavigationItem[];
  seo: {
    title: string;
    description: string;
    keywords: string[];
  };
};

/**
 * Public facts are taken from DR Detailing's Instagram biography and official
 * Linktree. Do not add phone, email, street address, opening hours, prices or a
 * wider service radius until the business has supplied and approved them.
 */
export const siteConfig: SiteConfig = {
  name: "DR Detailing",
  shortName: "DR",
  description:
    "Mobile detailing, valeting, polishing, paint enhancement, wax, ceramic coatings and maintenance in Stoke-on-Trent.",
  location: "Stoke-on-Trent",
  areaServed: ["Stoke-on-Trent"],
  instagram: "https://www.instagram.com/dr_detailing__/",
  tiktok: "https://www.tiktok.com/@drdetailing_",
  facebook: "https://www.facebook.com/DrDetailingStoke",
  youtube: "https://www.youtube.com/@DrDetailing__",
  linktree: "https://linktr.ee/DrDetailingStoke",
  navigation: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    { label: "About", href: "/about" },
    { label: "Get a quote", href: "/contact" },
  ],
  seo: {
    title: "DR Detailing | Mobile Detailing in Stoke-on-Trent",
    description:
      "Mobile detailing, valeting, paint correction, ceramic coatings and maintenance details in Stoke-on-Trent.",
    keywords: [
      "DR Detailing",
      "mobile detailing Stoke-on-Trent",
      "mobile valeting Stoke-on-Trent",
      "paint correction Stoke-on-Trent",
      "ceramic coatings Stoke-on-Trent",
      "car detailing Stoke-on-Trent",
    ],
  },
};
