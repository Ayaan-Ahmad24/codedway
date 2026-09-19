import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";

interface ServiceItem {
  slug: string;
  title: string;
  description: string;
  tags: string;
  icon: React.ReactNode;
}

const SERVICES: ServiceItem[] = [
  {
    slug: "seo",
    title: "Search Engine Optimization (SEO)",
    description:
      "Technical SEO, programmatic content architecture, and Core Web Vitals engineering. We position your brand for sustainable, compounding organic search revenue.",
    tags: "Technical SEO · Core Web Vitals · Authority",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
      </svg>
    ),
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    description:
      "Autonomous agent workflows, intelligent document parsing, and enterprise LLM integrations. We automate repetitive business operations with zero hallucination.",
    tags: "Agents · LLMs · Workflows",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
        <rect x="4" y="4" width="16" height="16" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
        <line x1="20" y1="9" x2="23" y2="9" />
        <line x1="20" y1="14" x2="23" y2="14" />
        <line x1="1" y1="9" x2="4" y2="9" />
        <line x1="1" y1="14" x2="4" y2="14" />
      </svg>
    ),
  },
  {
    slug: "website-development",
    title: "Website Development",
    description:
      "High-throughput enterprise marketing sites and web applications built in Next.js and TypeScript. Sub-second load times, responsive perfection, and zero technical debt.",
    tags: "Next.js · React · Full-Stack",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    slug: "mobile-app-development",
    title: "Mobile App Development",
    description:
      "Fluid 60fps iOS and Android applications built with Flutter and React Native. Offline-first local state, biometric security, and responsive touch ergonomics.",
    tags: "iOS · Android · Flutter · React Native",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
        <rect x="5" y="2" width="14" height="20" />
        <line x1="12" y1="18" x2="12.01" y2="18" />
      </svg>
    ),
  },
  {
    slug: "digital-marketing",
    title: "Digital Marketing",
    description:
      "Data-driven paid media, Google Ads, Meta Ads, server-side CAPI tracking, and Conversion Rate Optimization (CRO) engineered for positive return on ad spend.",
    tags: "PPC · Paid Social · Attribution · CRO",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    description:
      "Executive thought leadership, short-form video creative, and active community engagement across LinkedIn, X, Instagram, and TikTok that turns followers into clients.",
    tags: "LinkedIn · X · Short-Form Video · Community",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-full h-full">
        <circle cx="18" cy="5" r="3" />
        <circle cx="6" cy="12" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
        <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
      </svg>
    ),
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="pt-32 pb-32 px-6 sm:px-12 max-w-[1560px] mx-auto border-t border-[#1A1A1A]">
      <Reveal direction="up">
        <div className="mb-16">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#666666] font-mono mb-4">
            002 / Services
          </p>
          <h2 className="text-[40px] sm:text-[48px] font-light tracking-tight text-[#F0EDE8]">
            What we do.
          </h2>
          <p className="text-[16px] text-[#888888] mt-3 font-normal">
            End-to-end digital engineering, intelligent automation, and measurable growth.
          </p>
        </div>
      </Reveal>

      {/* Responsive grid of 6 cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {SERVICES.map((service, idx) => (
          <Reveal key={service.slug} delay={idx * 100} direction="up" scale>
            <Link
              href={`/services/${service.slug}`}
              className="bg-[#141414] border border-[#222222] p-8 sm:p-10 flex flex-col justify-between relative group glow-on-hover hover:border-accentLime/60 hover:-translate-y-1 transition-all duration-300 block h-full relative overflow-hidden"
            >
              {/* Subtle card top gradient line */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-accentLime/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 text-[#F0EDE8] group-hover:text-accentLime transition-colors p-2 bg-[#1C1C1C] border border-[#2A2A2A] group-hover:border-accentLime/40">
                  {service.icon}
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-[#555555] group-hover:text-accentLime transition-colors">
                    {`0${idx + 1} // CAPABILITY`}
                  </span>
                  <span className="text-accentLime text-base opacity-60 group-hover:opacity-100 group-hover:translate-x-1.5 transition-all">
                    &rarr;
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-[20px] font-bold text-[#F0EDE8] tracking-tight mb-3 group-hover:text-accentLime transition-colors font-sans">
                  {service.title}
                </h3>
                <p className="text-[14px] text-[#999999] leading-relaxed mb-8 font-light">
                  {service.description}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-[#666666] pt-6 border-t border-[#222222] uppercase tracking-wider group-hover:border-[#2A2A2A]">
                <span>{service.tags}</span>
                <span className="text-accentLime font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Learn more &rarr;
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>

      <Reveal delay={250} direction="up">
        <div className="mt-14 text-center">
          <Link
            href="/services"
            className="inline-block text-[14px] text-[#888888] hover:text-accentLime tracking-wide transition-colors"
          >
            Explore all services &amp; delivery models &rarr;
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
