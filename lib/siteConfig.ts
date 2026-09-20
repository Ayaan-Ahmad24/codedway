export const siteConfig = {
  name: "Codedway",
  legalName: "Codedway Digital Engineering",
  tagline: "Enterprise Digital Engineering & AI Systems",
  description:
    "Tier-1 enterprise digital engineering firm in Lahore, Pakistan. We architect and deliver high-throughput web platforms, autonomous AI systems, mobile applications, and high-performance digital growth strategies for clients across the US, UK, UAE, and Australia.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://codedway.com",
  ogImage: "/images/architecture-diagram.jpg",
  locale: "en_US",
  email: "codedwayofficial@gmail.com",
  phone: "+923149344093",
  address: {
    streetAddress: "Gulberg III",
    addressLocality: "Lahore",
    addressRegion: "Punjab",
    postalCode: "54000",
    addressCountry: "PK",
  },
  social: {
    instagram: "https://www.instagram.com/codedwayofficial/",
    facebook: "https://www.facebook.com/profile.php?id=61594073896496",
    twitter: "https://x.com/codedway_com",
    linkedin: "https://linkedin.com/company/codedway",
    github: "https://github.com/codedway",
  },
  navItems: [
    { label: "Case Studies", href: "/case-studies" },
    { label: "Services", href: "/services" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
  ],
  footerNav: {
    services: [
      { label: "Search Engine Optimization", href: "/services/seo" },
      { label: "AI Automation", href: "/services/ai-automation" },
      { label: "Website Development", href: "/services/website-development" },
      { label: "Mobile App Development", href: "/services/mobile-app-development" },
      { label: "Digital Marketing", href: "/services/digital-marketing" },
      { label: "Social Media Marketing", href: "/services/social-media-marketing" },
    ],
    company: [
      { label: "About Us", href: "/about" },
      { label: "Philosophy", href: "/about#philosophy" },
      { label: "Careers (We're hiring)", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
    caseStudies: [
      { label: "Fintech Real-Time Settlement", href: "/case-studies/enterprise-fintech-scale" },
      { label: "Autonomous Logistics & Dispatch", href: "/case-studies/enterprise-fintech-scale#architecture" },
      { label: "Cognitive Search & RAG Engine", href: "/case-studies/enterprise-fintech-scale#phases" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Security", href: "/security" },
      { label: "NDA Guarantee", href: "/nda" },
    ],
  },
} as const;
