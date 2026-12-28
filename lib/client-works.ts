export type ClientWork = {
  name: string;
  href: string;
  tagline: string;
  category: string;
  image: string;
  projectType: "Internal build";
};

/** Internal builds, prototypes, and web showcases created in-house by CLYKUR. */
export const CLIENT_WORKS: readonly ClientWork[] = [
  {
    name: "Elevatum",
    href: "https://elevatum.vercel.app",
    tagline: "Elevated digital presence for modern brands.",
    category: "Brand & Web",
    image: "/client-works/elevatum.webp",
    projectType: "Internal build",
  },
  {
    name: "GreyLabs AI",
    href: "https://greylabsai.vercel.app",
    tagline: "AI-forward experiences built for clarity and scale.",
    category: "AI & Technology",
    image: "/client-works/greylabs-ai.webp",
    projectType: "Internal build",
  },
  {
    name: "Neev Phygital Library",
    href: "https://nev-phygital-library.vercel.app",
    tagline: "Library and learning experiences brought online.",
    category: "Education & Media",
    image: "/client-works/nev-phygital-library.webp",
    projectType: "Internal build",
  },
  {
    name: "NOIR Atelier",
    href: "https://noiratelier.clykur.com",
    tagline: "Editorial fashion and atelier presence on the web.",
    category: "Fashion & Creative",
    image: "/client-works/noir-atelier.webp",
    projectType: "Internal build",
  },
  {
    name: "Forge Fitness",
    href: "https://forgefitness.clykur.com",
    tagline: "Training studio site built to convert visits into members.",
    category: "Fitness & Wellness",
    image: "/client-works/forge-fitness.webp",
    projectType: "Internal build",
  },
  {
    name: "Verity Health",
    href: "https://verityhealth.clykur.com",
    tagline: "Clinical credibility and care, presented with trust.",
    category: "Healthcare",
    image: "/client-works/verity-health.webp",
    projectType: "Internal build",
  },
  {
    name: "Aurelia Visuals",
    href: "https://aureliavisuals.clykur.com",
    tagline: "We capture stories that sell.",
    category: "Photography & Branding",
    image: "/client-works/aurelia-visuals.webp",
    projectType: "Internal build",
  },
  {
    name: "Yogisthaan Cafe",
    href: "https://yogisthaancafe.clykur.com",
    tagline: "A sanctuary in the middle of the city.",
    category: "Café & Wellness Experience",
    image: "/client-works/yogisthaan-cafe.webp",
    projectType: "Internal build",
  },
  {
    name: "Pavan Travels",
    href: "https://pavantravels.vercel.app",
    tagline: "Trusted chauffeured travel with elegance.",
    category: "Travel & Transport",
    image: "/client-works/pavan-travels.webp",
    projectType: "Internal build",
  },
  {
    name: "Drapeva",
    href: "https://drapeva.in",
    tagline: "Redefining style for the modern Indian woman.",
    category: "Fashion",
    image: "/client-works/drapeva.webp",
    projectType: "Internal build",
  },
];
