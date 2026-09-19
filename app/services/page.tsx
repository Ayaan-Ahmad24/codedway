import type { Metadata } from "next";
import { constructMetadata, getBreadcrumbSchema, getFAQSchema } from "@/lib/seo";
import { siteConfig } from "@/lib/siteConfig";
import { ServicesHeroSection } from "@/components/sections/services/ServicesHeroSection";
import { ServicesListSection } from "@/components/sections/services/ServicesListSection";
import { EngagementModelsSection } from "@/components/sections/services/EngagementModelsSection";
import { ServicesCtaSection } from "@/components/sections/services/ServicesCtaSection";

export const metadata: Metadata = constructMetadata({
  title: "Core Services | SEO, AI Automation, Web & Mobile Development, Marketing",
  description:
    "Explore Codedway's services: Technical SEO, AI Automation, Website Development, Mobile App Development, Performance Digital Marketing, and Social Media Marketing.",
  canonical: "/services",
});

const SERVICES_FAQS = [
  {
    question: "What core services does Codedway offer?",
    answer:
      "We provide 6 core capabilities: Search Engine Optimization (SEO), AI Automation, Website Development, Mobile App Development, Performance Digital Marketing, and Social Media Marketing.",
  },
  {
    question: "What are Codedway's commercial engagement models?",
    answer:
      "We offer flexible partnership structures: Project-based (fixed scope, deliverables, and milestones) and Monthly Retainers (dedicated ongoing team allocation with weekly sprints).",
  },
  {
    question: "How quickly can Codedway launch a project or campaign?",
    answer:
      "Digital marketing and SEO sprints launch within 1 to 2 weeks of kickoff. Custom AI automation and website/mobile applications typically ship within 4 to 10 weeks.",
  },
  {
    question: "How does Codedway guarantee quality and measurable results?",
    answer:
      "We build with strict software engineering discipline, server-side tracking, and data attribution. Every sprint delivers tangible code, deployed assets, and transparent Looker Studio dashboards.",
  },
];

export default function ServicesPage() {
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: "Home", item: "/" },
    { name: "Services", item: "/services" },
  ]);

  const faqSchema = getFAQSchema(SERVICES_FAQS);

  // Service schema for GEO & AI Search
  const servicesSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: [
      {
        "@type": "Service",
        name: "Search Engine Optimization (SEO)",
        serviceType: "Search Engine Optimization",
        provider: { "@id": `${siteConfig.url}/#organization` },
        description:
          "Data-backed technical SEO, programmatic content architecture, and Core Web Vitals optimization.",
        url: `${siteConfig.url}/services/seo`,
      },
      {
        "@type": "Service",
        name: "AI Automation",
        serviceType: "Artificial Intelligence Automation",
        provider: { "@id": `${siteConfig.url}/#organization` },
        description:
          "Autonomous agent workflows, intelligent document extraction, and enterprise LLM integrations.",
        url: `${siteConfig.url}/services/ai-automation`,
      },
      {
        "@type": "Service",
        name: "Website Development",
        serviceType: "Web Development",
        provider: { "@id": `${siteConfig.url}/#organization` },
        description:
          "High-performance digital flagships, web applications, and headless architectures in Next.js and TypeScript.",
        url: `${siteConfig.url}/services/website-development`,
      },
      {
        "@type": "Service",
        name: "Mobile App Development",
        serviceType: "Mobile Application Development",
        provider: { "@id": `${siteConfig.url}/#organization` },
        description:
          "Cross-platform and native iOS & Android applications engineered with Flutter and React Native.",
        url: `${siteConfig.url}/services/mobile-app-development`,
      },
      {
        "@type": "Service",
        name: "Digital Marketing",
        serviceType: "Digital Marketing & Performance Media",
        provider: { "@id": `${siteConfig.url}/#organization` },
        description:
          "Data-driven full-funnel digital marketing, algorithmic PPC management, and Conversion Rate Optimization.",
        url: `${siteConfig.url}/services/digital-marketing`,
      },
      {
        "@type": "Service",
        name: "Social Media Marketing",
        serviceType: "Social Media Marketing",
        provider: { "@id": `${siteConfig.url}/#organization` },
        description:
          "Executive thought leadership, short-form video creative, and active community growth across major platforms.",
        url: `${siteConfig.url}/services/social-media-marketing`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesSchema) }}
      />

      <ServicesHeroSection />
      <ServicesListSection />
      <EngagementModelsSection />
      <ServicesCtaSection />
    </>
  );
}
