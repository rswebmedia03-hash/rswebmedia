import {
  BlogPost,
  PortfolioProject,
  PricingPlan,
  Service,
  TeamMember,
  Testimonial,
} from "@/types";

export const siteConfig = {
  name: "RS Webmedia",
  tagline: "We Build Websites That Grow Businesses.",
  description:
    "RS Webmedia designs and builds high-converting websites for small businesses, restaurants, resorts, real estate, medical clinics, and educational institutions.",
  url: "https://www.rswebmedia.com",
  email: "hello@rswebmedia.com",
  phone: "+1 (555) 010-2030",
  whatsapp: "https://wa.me/15550102030",
  address: "148 Market Street, Suite 400, San Francisco, CA 94103",
  hours: "Mon – Fri, 9:00 AM – 6:00 PM (PST)",
  social: {
    twitter: "https://twitter.com/rswebmedia",
    instagram: "https://instagram.com/rswebmedia",
    linkedin: "https://linkedin.com/company/rswebmedia",
    facebook: "https://facebook.com/rswebmedia",
    dribbble: "https://dribbble.com/rswebmedia",
  },
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Pricing", href: "/pricing" },
  { label: "Process", href: "/process" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const clientLogos = [
  "Northgate Realty",
  "Bloom & Basil",
  "Harbor Point Resort",
  "Clearwater Clinic",
  "Ridgeline Academy",
  "Kestrel Coffee Co.",
  "Summit Legal Group",
  "Verde Living",
];

export const services: Service[] = [
  {
    slug: "business-websites",
    title: "Business Websites",
    icon: "Building2",
    shortDescription: "Professional sites that establish credibility and win trust fast.",
    overview:
      "A custom-built website for your business that communicates what you do, who you serve, and why you're the right choice — built to convert visitors from the first scroll.",
    features: [
      "Custom design, not a template",
      "Mobile-first responsive layout",
      "Fast page loads under 2 seconds",
      "Built-in contact & lead forms",
      "Content management for easy updates",
    ],
    benefits: [
      "Look established and trustworthy online",
      "Turn more visitors into inquiries",
      "Update your own content without a developer",
    ],
    process: ["Discovery call", "Sitemap & wireframes", "Design", "Build", "Launch"],
    startingPrice: "$1,200",
    faqs: [
      {
        question: "How long does a business website take?",
        answer: "Most business websites launch in 3–4 weeks from kickoff to go-live.",
      },
      {
        question: "Can I update the content myself later?",
        answer: "Yes — every site ships with a simple content editor so you can update text and images without touching code.",
      },
    ],
  },
  {
    slug: "corporate-websites",
    title: "Corporate Websites",
    icon: "Landmark",
    shortDescription: "Larger, structured sites for established companies and teams.",
    overview:
      "A scalable website architecture for companies with multiple departments, service lines, or locations — with the structure and polish investors and enterprise clients expect.",
    features: [
      "Multi-department page architecture",
      "Investor / press resource sections",
      "Careers & team pages",
      "Role-based content permissions",
    ],
    benefits: [
      "Present a unified, professional brand",
      "Scale content across teams and locations",
      "Support recruiting and investor relations",
    ],
    process: ["Discovery", "Information architecture", "Design system", "Build", "QA", "Launch"],
    startingPrice: "$4,500",
    faqs: [
      {
        question: "Do you work with our internal marketing team?",
        answer: "Yes, we regularly collaborate with in-house marketing and brand teams throughout the build.",
      },
    ],
  },
  {
    slug: "landing-pages",
    title: "Landing Pages",
    icon: "MousePointerClick",
    shortDescription: "Focused, high-converting pages for campaigns and launches.",
    overview:
      "A single-purpose page engineered around one goal — signups, bookings, or sales — with copy and layout tuned specifically for that conversion.",
    features: [
      "Conversion-focused copywriting support",
      "A/B test-ready structure",
      "Fast load times for paid traffic",
      "Analytics & pixel integration",
    ],
    benefits: ["Higher conversion rate from ad spend", "Launch campaigns quickly", "Test messaging with confidence"],
    process: ["Goal definition", "Copy & wireframe", "Design", "Build", "Launch"],
    startingPrice: "$650",
    faqs: [
      { question: "Can you connect this to our ad platform?", answer: "Yes, we set up conversion tracking for Google Ads, Meta, and other platforms." },
    ],
  },
  {
    slug: "ecommerce-stores",
    title: "E-commerce Stores",
    icon: "ShoppingCart",
    shortDescription: "Full online stores built to sell, not just display products.",
    overview:
      "A complete e-commerce build with product catalog, cart, checkout, and payment processing — designed around merchandising and conversion, not just a product list.",
    features: [
      "Custom product & category pages",
      "Secure checkout & payment integration",
      "Inventory & order management",
      "Abandoned cart recovery",
    ],
    benefits: ["Sell directly from your own site", "Own your customer data", "Scale beyond marketplace fees"],
    process: ["Discovery", "Catalog structure", "Design", "Build & integrations", "Testing", "Launch"],
    startingPrice: "$2,800",
    faqs: [
      { question: "Which payment processors do you support?", answer: "We integrate Stripe, PayPal, and most major regional payment gateways." },
    ],
  },
  {
    slug: "shopify-development",
    title: "Shopify Development",
    icon: "Store",
    shortDescription: "Custom Shopify themes and store builds for retail brands.",
    overview:
      "A fully custom Shopify theme built on your brand, with the apps and integrations your store actually needs — no bloated starter themes.",
    features: ["Custom theme development", "App integrations", "Speed optimization", "Migration from other platforms"],
    benefits: ["Launch on the platform retailers trust", "Faster store, fewer app conflicts", "Easier scaling as you grow"],
    process: ["Discovery", "Theme design", "Development", "App setup", "Launch"],
    startingPrice: "$2,200",
    faqs: [{ question: "Can you migrate our existing store?", answer: "Yes, we handle migrations from WooCommerce, Squarespace, and other platforms." }],
  },
  {
    slug: "wordpress-development",
    title: "WordPress Development",
    icon: "Feather",
    shortDescription: "Custom WordPress builds you can manage without a developer.",
    overview:
      "A custom-coded WordPress site — not a page-builder template — giving you a clean editing experience and a site that's actually fast.",
    features: ["Custom theme, no bloated builders", "Editable blocks for every section", "Plugin audit & security setup", "SEO-ready structure"],
    benefits: ["Full content control", "Faster than typical WordPress sites", "Lower long-term maintenance risk"],
    process: ["Discovery", "Design", "Custom theme build", "Content migration", "Launch"],
    startingPrice: "$1,800",
    faqs: [{ question: "Will I be able to edit pages myself?", answer: "Yes, we build custom editable blocks for exactly the sections you need to update." }],
  },
  {
    slug: "website-redesign",
    title: "Website Redesign",
    icon: "RefreshCw",
    shortDescription: "Modernize an outdated site without losing your SEO equity.",
    overview:
      "We rebuild your existing site with modern design and performance while preserving URL structure, rankings, and content that's already working for you.",
    features: ["SEO-safe URL migration", "Modern responsive redesign", "Content audit & rewrite support", "Redirect mapping"],
    benefits: ["Protect existing search rankings", "Modernize without starting from zero", "Improve conversion on proven traffic"],
    process: ["Audit", "Strategy", "Design", "Build", "Redirect & launch"],
    startingPrice: "$1,500",
    faqs: [{ question: "Will we lose our Google rankings?", answer: "We map every redirect carefully specifically to prevent ranking loss during migration." }],
  },
  {
    slug: "seo-optimization",
    title: "SEO Optimization",
    icon: "Search",
    shortDescription: "Technical and on-page SEO to help people actually find you.",
    overview:
      "Ongoing or one-time SEO work covering technical health, on-page optimization, and structured data so search engines understand and rank your site.",
    features: ["Technical SEO audit", "On-page optimization", "Structured data (JSON-LD)", "Local SEO & Google Business setup"],
    benefits: ["More organic visibility", "Better local search presence", "Long-term compounding traffic"],
    process: ["Audit", "Keyword strategy", "On-page fixes", "Monitoring & reporting"],
    startingPrice: "$500/mo",
    faqs: [{ question: "How long until we see results?", answer: "Most clients see meaningful movement within 8–12 weeks, depending on competition." }],
  },
  {
    slug: "website-maintenance",
    title: "Website Maintenance",
    icon: "ShieldCheck",
    shortDescription: "Updates, backups, and monitoring so your site stays healthy.",
    overview:
      "Ongoing care for your website — updates, security monitoring, backups, and small content changes — so you never have to think about it.",
    features: ["Monthly updates & backups", "Uptime & security monitoring", "Small content edits included", "Priority support"],
    benefits: ["Peace of mind", "Fewer security risks", "One point of contact for changes"],
    process: ["Onboarding", "Monthly maintenance cycle", "Monthly report"],
    startingPrice: "$150/mo",
    faqs: [{ question: "What counts as a small content edit?", answer: "Text swaps, image updates, and minor layout tweaks — typically under 30 minutes of work." }],
  },
  {
    slug: "speed-optimization",
    title: "Speed Optimization",
    icon: "Gauge",
    shortDescription: "Make an existing site load fast without a full rebuild.",
    overview:
      "A focused performance pass on your current site — image optimization, code splitting, caching, and font loading — to improve Core Web Vitals and Lighthouse scores.",
    features: ["Image & asset optimization", "Caching & CDN setup", "Code splitting & lazy loading", "Core Web Vitals report"],
    benefits: ["Lower bounce rate", "Better search ranking signals", "Improved mobile experience"],
    process: ["Performance audit", "Optimization pass", "Re-test & report"],
    startingPrice: "$450",
    faqs: [{ question: "Do you need our source code?", answer: "In most cases yes, or CMS/hosting access — we'll confirm exactly what's needed after the audit." }],
  },
  {
    slug: "booking-websites",
    title: "Booking Websites",
    icon: "CalendarCheck2",
    shortDescription: "Reservation and appointment systems for hospitality & services.",
    overview:
      "A website with built-in booking or reservation flows — for hotels, resorts, restaurants, or appointment-based businesses — connected to your calendar or PMS.",
    features: ["Real-time availability", "Calendar / PMS integrations", "Automated confirmations", "Deposit & payment handling"],
    benefits: ["Fewer phone bookings to manage", "Reduce no-shows with confirmations", "24/7 booking availability"],
    process: ["Discovery", "Flow mapping", "Design", "Integration build", "Testing", "Launch"],
    startingPrice: "$2,000",
    faqs: [{ question: "Can it connect to our existing booking system?", answer: "In most cases yes — we integrate with common PMS and scheduling platforms via API." }],
  },
  {
    slug: "custom-web-applications",
    title: "Custom Web Applications",
    icon: "Code2",
    shortDescription: "Portals, dashboards, and tools built around your workflow.",
    overview:
      "Beyond a marketing site — a custom web application for internal tools, client portals, or product dashboards, built on modern, maintainable technology.",
    features: ["Custom logic & workflows", "User authentication & roles", "Database design", "API integrations"],
    benefits: ["Software built around your process, not the other way around", "Full ownership of the codebase", "Scales as your needs grow"],
    process: ["Discovery & scoping", "Architecture", "Design", "Development sprints", "QA", "Launch"],
    startingPrice: "Custom quote",
    faqs: [{ question: "Do we own the code?", answer: "Yes — you receive full ownership of the source code upon final payment." }],
  },
];

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: "harbor-point-resort",
    name: "Harbor Point Resort",
    category: "Resort",
    industry: "Hospitality",
    techStack: ["Next.js", "Tailwind CSS", "Sanity CMS"],
    description: "A booking-first resort website with real-time room availability and a visual room selector.",
    liveUrl: "https://example.com/harbor-point",
    results: [
      { label: "Direct bookings", value: "+64%" },
      { label: "Page load time", value: "1.1s" },
    ],
    colorFrom: "#0EA5B0",
    colorTo: "#2563EB",
  },
  {
    slug: "clearwater-clinic",
    name: "Clearwater Clinic",
    category: "Medical",
    industry: "Healthcare",
    techStack: ["Next.js", "TypeScript", "Cal.com API"],
    description: "A calm, accessible clinic site with online appointment scheduling and insurance lookup.",
    liveUrl: "https://example.com/clearwater-clinic",
    results: [
      { label: "Online bookings", value: "+81%" },
      { label: "Bounce rate", value: "-32%" },
    ],
    colorFrom: "#14B8A6",
    colorTo: "#0F766E",
  },
  {
    slug: "northgate-realty",
    name: "Northgate Realty",
    category: "Real Estate",
    industry: "Real Estate",
    techStack: ["Next.js", "Mapbox", "Tailwind CSS"],
    description: "An IDX-integrated listings site with map search and saved-property alerts.",
    liveUrl: "https://example.com/northgate-realty",
    results: [
      { label: "Lead form submits", value: "+47%" },
      { label: "Avg. session", value: "4m 12s" },
    ],
    colorFrom: "#2563EB",
    colorTo: "#1E3A8A",
  },
  {
    slug: "bloom-and-basil",
    name: "Bloom & Basil",
    category: "Restaurant",
    industry: "Food & Beverage",
    techStack: ["Next.js", "Stripe", "Framer Motion"],
    description: "A warm, editorial restaurant site with online ordering and a seasonal menu system.",
    liveUrl: "https://example.com/bloom-and-basil",
    results: [
      { label: "Online orders", value: "+120%" },
      { label: "Mobile conversion", value: "+38%" },
    ],
    colorFrom: "#F59E0B",
    colorTo: "#DC2626",
  },
  {
    slug: "ridgeline-academy",
    name: "Ridgeline Academy",
    category: "Education",
    industry: "Education",
    techStack: ["Next.js", "Contentful", "Tailwind CSS"],
    description: "An admissions-focused school website with a guided enrollment funnel.",
    liveUrl: "https://example.com/ridgeline-academy",
    results: [
      { label: "Enrollment inquiries", value: "+56%" },
      { label: "Lighthouse score", value: "98" },
    ],
    colorFrom: "#7C3AED",
    colorTo: "#2563EB",
  },
  {
    slug: "verde-living",
    name: "Verde Living",
    category: "E-commerce",
    industry: "Retail",
    techStack: ["Shopify", "Liquid", "GSAP"],
    description: "A sustainable homeware storefront with editorial product storytelling.",
    liveUrl: "https://example.com/verde-living",
    results: [
      { label: "Revenue per visitor", value: "+29%" },
      { label: "Cart abandonment", value: "-18%" },
    ],
    colorFrom: "#16A34A",
    colorTo: "#14B8A6",
  },
];

export const portfolioCategories = [
  "All",
  "Business",
  "Restaurant",
  "Resort",
  "Hotel",
  "Real Estate",
  "Medical",
  "Education",
  "Portfolio",
  "E-commerce",
] as const;

export const testimonials: Testimonial[] = [
  {
    name: "Amelia Ruiz",
    role: "General Manager",
    company: "Harbor Point Resort",
    quote:
      "Direct bookings jumped within the first month of launch. The site finally matches the quality of the property itself.",
    rating: 5,
  },
  {
    name: "Dr. James Okafor",
    role: "Founder",
    company: "Clearwater Clinic",
    quote:
      "Patients tell us the booking flow is the easiest they've used. RS Webmedia understood exactly what our front desk needed.",
    rating: 5,
  },
  {
    name: "Priya Nandan",
    role: "Marketing Director",
    company: "Northgate Realty",
    quote:
      "Our agents finally have a site they're proud to send to clients. Lead quality improved as much as lead volume.",
    rating: 5,
  },
  {
    name: "Tom Bellweather",
    role: "Owner",
    company: "Bloom & Basil",
    quote:
      "Online orders more than doubled. The team was responsive and genuinely cared about getting the details right.",
    rating: 5,
  },
  {
    name: "Sarah Lindqvist",
    role: "Head of Admissions",
    company: "Ridgeline Academy",
    quote:
      "Inquiries are up and the enrollment process finally feels as good as our campus tours.",
    rating: 5,
  },
];

export const pricingPlans: PricingPlan[] = [
  {
    name: "Starter",
    price: "$1,200",
    cadence: "one-time",
    description: "A focused, professional website for small businesses getting online the right way.",
    features: [
      "Up to 5 pages",
      "Mobile-first responsive design",
      "Basic SEO setup",
      "Contact form",
      "2 rounds of revisions",
      "30-day post-launch support",
    ],
    cta: "Get Started",
  },
  {
    name: "Business",
    price: "$2,800",
    cadence: "one-time",
    description: "For growing businesses that need more pages, more polish, and ongoing flexibility.",
    features: [
      "Up to 12 pages",
      "Custom animations & interactions",
      "Advanced on-page SEO",
      "Blog / CMS setup",
      "Booking or lead-form integrations",
      "4 rounds of revisions",
      "90-day post-launch support",
    ],
    highlighted: true,
    cta: "Get Started",
  },
  {
    name: "Premium",
    price: "Custom",
    cadence: "quote",
    description: "For e-commerce, booking platforms, and custom web applications.",
    features: [
      "Unlimited pages",
      "E-commerce or custom application build",
      "Third-party & API integrations",
      "Dedicated project manager",
      "Priority support & SLA",
      "Ongoing maintenance plan included",
    ],
    cta: "Book a Consultation",
  },
];

export const pricingComparison = [
  { feature: "Pages included", starter: "Up to 5", business: "Up to 12", premium: "Unlimited" },
  { feature: "Custom design", starter: true, business: true, premium: true },
  { feature: "Mobile responsive", starter: true, business: true, premium: true },
  { feature: "Basic SEO", starter: true, business: true, premium: true },
  { feature: "Advanced SEO & structured data", starter: false, business: true, premium: true },
  { feature: "CMS / Blog", starter: false, business: true, premium: true },
  { feature: "Booking / payment integration", starter: false, business: true, premium: true },
  { feature: "Custom web application logic", starter: false, business: false, premium: true },
  { feature: "Dedicated project manager", starter: false, business: false, premium: true },
  { feature: "Post-launch support", starter: "30 days", business: "90 days", premium: "Ongoing" },
];

export const processSteps = [
  {
    step: "01",
    title: "Discovery",
    description: "We learn your business, audience, and goals through a structured discovery call and questionnaire.",
  },
  {
    step: "02",
    title: "Planning",
    description: "We map the sitemap, content requirements, and technical scope before any design begins.",
  },
  {
    step: "03",
    title: "UI/UX Design",
    description: "We design custom layouts in Figma, reviewed with you at each milestone.",
  },
  {
    step: "04",
    title: "Development",
    description: "We build the site with modern, production-ready code — no page builders, no shortcuts.",
  },
  {
    step: "05",
    title: "Testing",
    description: "We test across devices, browsers, and accessibility standards before anything ships.",
  },
  {
    step: "06",
    title: "Launch",
    description: "We handle deployment, DNS, and a final QA pass, then go live with you.",
  },
  {
    step: "07",
    title: "Maintenance",
    description: "We stay on to monitor, update, and support your site so it keeps performing.",
  },
];

export const faqs = [
  {
    question: "How long does it take to build a website?",
    answer: "Most projects take 3–6 weeks depending on scope. Landing pages can launch in as little as 1 week; custom applications take longer.",
  },
  {
    question: "Do you offer payment plans?",
    answer: "Yes, most projects are split into a deposit and milestone-based payments through the build.",
  },
  {
    question: "Will my website be mobile-friendly?",
    answer: "Every site we build is designed mobile-first and tested across real devices before launch.",
  },
  {
    question: "Can you help with content and copywriting?",
    answer: "Yes, we offer copywriting support as part of Business and Premium packages, or as an add-on.",
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer: "Yes, all plans include post-launch support, and we offer ongoing maintenance plans for continued updates.",
  },
  {
    question: "What if I already have a website?",
    answer: "We offer redesign services that preserve your existing SEO rankings while modernizing your design and performance.",
  },
];

export const whyChooseUs = [
  { title: "Fast Loading", description: "Sub-2-second load times on every build.", icon: "Zap" },
  { title: "Mobile Responsive", description: "Designed mobile-first, tested on real devices.", icon: "Smartphone" },
  { title: "SEO Optimized", description: "Built with technical SEO from day one.", icon: "TrendingUp" },
  { title: "Secure", description: "HTTPS, hardened hosting, and regular updates.", icon: "Lock" },
  { title: "Premium Design", description: "Custom design — never a generic template.", icon: "Sparkles" },
  { title: "Easy to Manage", description: "Update content yourself, no developer required.", icon: "Settings2" },
  { title: "Scalable", description: "Architecture that grows with your business.", icon: "TrendingUp" },
  { title: "Modern Technology", description: "Next.js, React, and TypeScript under the hood.", icon: "Cpu" },
  { title: "Affordable Pricing", description: "Transparent packages with no hidden costs.", icon: "PiggyBank" },
];

export const teamMembers: TeamMember[] = [
  { name: "Rhea Sharma", role: "Founder & Creative Director", bio: "10+ years leading design for growth-stage companies." },
  { name: "Marcus Webb", role: "Lead Engineer", bio: "Full-stack engineer specializing in performance and Next.js." },
  { name: "Yuki Tanaka", role: "UX Designer", bio: "Focused on conversion-driven, accessible interface design." },
  { name: "Daniel Kim", role: "SEO Strategist", bio: "Builds technical SEO foundations that compound over time." },
];

export const stats = [
  { label: "Websites launched", value: 180, suffix: "+" },
  { label: "Average Lighthouse score", value: 96, suffix: "" },
  { label: "Client retention rate", value: 92, suffix: "%" },
  { label: "Years in business", value: 8, suffix: "" },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "why-page-speed-affects-conversions",
    title: "Why Page Speed Directly Affects Your Conversion Rate",
    excerpt: "A one-second delay can cost you meaningful conversions. Here's what actually moves the needle on speed.",
    content: [
      "Page speed isn't a vanity metric — it's a revenue metric. Studies consistently show that even small delays in load time correlate with measurable drops in conversion rate, especially on mobile.",
      "The biggest wins usually come from image optimization, reducing third-party scripts, and choosing a hosting setup with a CDN close to your customers.",
      "Before investing in more traffic, it's worth auditing what happens to the traffic you already have. A faster site converts more of it.",
    ],
    category: "Performance",
    date: "2026-06-02",
    readTime: "5 min read",
    author: "Marcus Webb",
  },
  {
    slug: "seo-checklist-for-small-business-websites",
    title: "A Practical SEO Checklist for Small Business Websites",
    excerpt: "The technical and on-page basics that matter most before you spend a dollar on ads.",
    content: [
      "Most small business websites are missing fundamentals long before they need advanced SEO tactics: proper heading structure, unique title tags, and a submitted sitemap.",
      "Local businesses in particular benefit from a claimed and optimized Google Business Profile, consistent NAP (name, address, phone) information, and location-specific landing pages.",
      "Structured data (JSON-LD) helps search engines understand your content and can unlock rich results like star ratings and FAQs directly in search.",
    ],
    category: "SEO",
    date: "2026-05-18",
    readTime: "6 min read",
    author: "Daniel Kim",
  },
  {
    slug: "signs-your-website-needs-a-redesign",
    title: "5 Signs Your Website Needs a Redesign (Not Just a Refresh)",
    excerpt: "Some problems can be patched. Others mean it's time to rebuild from the ground up.",
    content: [
      "If your site isn't fully responsive, loads slowly on mobile, or your bounce rate has crept upward over time, incremental fixes often aren't enough.",
      "A redesign is also worth considering when your brand has evolved but your website hasn't — the mismatch erodes trust with new visitors.",
      "The good news: a redesign doesn't mean losing your SEO progress. With careful URL mapping and redirects, you can modernize without starting from zero.",
    ],
    category: "Design",
    date: "2026-04-27",
    readTime: "4 min read",
    author: "Rhea Sharma",
  },
];

export const blogCategories = ["All", "Performance", "SEO", "Design"];
