export type Service = {
  slug: string;
  title: string;
  shortDescription: string;
  overview: string;
  features: string[];
  benefits: string[];
  process: string[];
  startingPrice: string;
  faqs: { question: string; answer: string }[];
  icon: string;
};

export type PortfolioProject = {
  slug: string;
  name: string;
  category:
    | "Business"
    | "Restaurant"
    | "Resort"
    | "Hotel"
    | "Real Estate"
    | "Medical"
    | "Education"
    | "Portfolio"
    | "E-commerce";
  industry: string;
  techStack: string[];
  description: string;
  liveUrl: string;
  results: { label: string; value: string }[];
  colorFrom: string;
  colorTo: string;
};

export type Testimonial = {
  name: string;
  role: string;
  company: string;
  quote: string;
  rating: number;
};

export type PricingPlan = {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  cta: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string[];
  category: string;
  date: string;
  readTime: string;
  author: string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
};
