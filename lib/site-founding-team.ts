export type FoundingTeamMember = {
  id: string;
  name: string;
  role: string;
  linkedIn: string;
  imageSrc: string;
  imageAlt: string;
  /** Tailwind object-position for portrait crop */
  imagePosition?: string;
};

/** Public proprietor roster. CLYKUR is a one-person, founder-led sole proprietorship. */
export const CLYKUR_FOUNDING_TEAM: FoundingTeamMember[] = [
  {
    id: "chandu-kalluru",
    name: "Chandu Kalluru",
    role: "Founder & Proprietor",
    linkedIn: "https://www.linkedin.com/in/chandu-kalluru/",
    imageSrc: "/images/founding-team/chandu-kalluru.jpg",
    imageAlt: "Chandu Kalluru, Founder and Proprietor of CLYKUR",
    imagePosition: "center 22%",
  },
];
