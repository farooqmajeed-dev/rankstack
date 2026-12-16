export const SITE_CONFIG = {
  name: "RankStack",
  legalName: "RankStack Digital Engineering & AI Search Agency",
  tagline: "Enterprise Full-Stack Engineering, Technical SEO, GEO & AEO Growth Agency",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://rankstack-mu.vercel.app",
  logo: "/rankstack-logo.jpg",
  founder: {
    name: "Muhammad Farooq",
    role: "Founder & Principal Full-Stack / Search Architect",
    linkedin: "https://www.linkedin.com/in/mfarooqmajeed/",
  },
  contact: {
    email: "rankstackdigital@gmail.com",
  },
  socials: {
    instagram: "https://www.instagram.com/rankstackdigital/",
    linkedin: "https://www.linkedin.com/in/mfarooqmajeed/",
  },
  markets: ["United States", "United Kingdom", "United Arab Emirates", "Saudi Arabia", "European Union"],
  industries: ["B2B SaaS", "FinTech", "Healthcare & MedTech", "Enterprise E-Commerce", "Professional Services"],
  foundedYear: 2019,
  experienceYears: "7+",
} as const;
