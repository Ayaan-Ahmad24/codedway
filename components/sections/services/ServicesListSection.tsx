import Link from "next/link";

interface ServiceDetail {
  id: string;
  num: string;
  title: string;
  headline: string;
  description: string;
  bullets: string[];
  slug: string;
  terminal: {
    command: string;
    runtime: string;
    outputs: string[];
  };
}

const SERVICES_DETAILS: ServiceDetail[] = [
  {
    id: "seo",
    num: "01",
    title: "SEARCH ENGINE OPTIMIZATION (SEO)",
    headline: "Data-driven technical SEO and organic revenue scaling.",
    description:
      "We engineer search dominance through algorithmic site structure, Core Web Vitals optimization, entity-based schema graphing, and programmatic SEO pipelines that capture high-intent buyers.",
    bullets: [
      "Core Web Vitals remediation (sub-1.2s LCP, zero CLS)",
      "Programmatic SEO architecture & CMS automation",
      "Full Schema.org JSON-LD graph injection for AI search (Perplexity, AIO)",
      "Technical crawl budget & indexation hierarchy tuning",
    ],
    slug: "seo",
    terminal: {
      command: "codedway-seo --audit --strict",
      runtime: "python_v3.12",
      outputs: [
        "[AUDIT] Scanning crawl depth and indexation coverage...",
        "[PASS] 0 render-blocking assets detected",
        "[PASS] Core Web Vitals: LCP 0.8s · CLS 0.000 · INP 42ms",
        "[GRAPH] Injected 6 connected Schema.org entities",
        "[STATUS] Organic indexation score: 99.4/100",
      ],
    },
  },
  {
    id: "ai-automation",
    num: "02",
    title: "AI AUTOMATION",
    headline: "Autonomous agent workflows and intelligent enterprise operations.",
    description:
      "We replace fragile, manual operational bottlenecks with deterministic AI agent pipelines, vision document extractors, and custom LLM reasoning chains engineered with strict schema validation.",
    bullets: [
      "Autonomous multi-agent task orchestration (LangChain, LlamaIndex)",
      "Automated document, receipt, and invoice extraction pipelines",
      "Enterprise RAG with hybrid vector + sparse BM25 retrieval",
      "CRM & ERP bi-directional sync (Salesforce, HubSpot, Stripe)",
    ],
    slug: "ai-automation",
    terminal: {
      command: "agent-pipeline --orchestrate --workers=8",
      runtime: "langchain_v0.2",
      outputs: [
        "[INIT] Loading hybrid retrieval indices from Qdrant...",
        "[AGENT] Dispatched 4 parallel reasoning workers",
        "[EXTRACT] Ingested 1,420 unstructured invoice PDFs",
        "[ASSERT] 100% Pydantic output schema compliance",
        "[METRIC] Net processing time reduced by 85%",
      ],
    },
  },
  {
    id: "website-development",
    num: "03",
    title: "WEBSITE DEVELOPMENT",
    headline: "High-performance digital flagships built with Next.js and TypeScript.",
    description:
      "We architect and ship production web platforms with zero layout shift, server-driven component streaming, and headless CMS integrations designed for extreme conversion velocity.",
    bullets: [
      "Next.js 14 App Router with React Server Components (RSC)",
      "Zero-radius brutalist & modern responsive design systems",
      "Headless CMS integration (Sanity, Strapi, dynamic MDX)",
      "Sub-100ms TTFB global edge deployment on Vercel",
    ],
    slug: "website-development",
    terminal: {
      command: "next build && next-sitemap",
      runtime: "next_v14.2",
      outputs: [
        "[BUILD] Compiling 37 static and serverless routes...",
        "[OPTIMIZE] Extracted zero-bundle client islands",
        "[PERF] First Load JS: 87.3 kB (Shared across all routes)",
        "[SITEMAP] Generated XML sitemap for 100% verified routes",
        "[DEPLOY] Edge network ready: 0ms cold starts",
      ],
    },
  },
  {
    id: "mobile-app-development",
    num: "04",
    title: "MOBILE APP DEVELOPMENT",
    headline: "Fluid 60fps iOS and Android applications with native performance.",
    description:
      "We engineer cross-platform mobile architectures using Flutter and React Native. Offline-first local state, biometric secure enclaves, and responsive touch mechanics built to scale.",
    bullets: [
      "Cross-platform iOS & Android compilation from single codebase",
      "Offline-first local caching (WatermelonDB, SQLite) with auto-sync",
      "Biometric authentication (Apple Face ID / Android Biometrics)",
      "Automated Fastlane pipelines for TestFlight and Play Store",
    ],
    slug: "mobile-app-development",
    terminal: {
      command: "fastlane release --platform=both",
      runtime: "fastlane_v2.219",
      outputs: [
        "[BUILD] Compiling native ARM64 release binaries...",
        "[FRAME] 60fps animation budget verified: 0 frame drops",
        "[TEST] 148 end-to-end device integration tests passed",
        "[STORE] Uploaded bundle to TestFlight and Play Store Internal",
        "[RELEASE] Verified zero crash rate in staging fleet",
      ],
    },
  },
  {
    id: "digital-marketing",
    num: "05",
    title: "DIGITAL MARKETING",
    headline: "Data-driven paid media, attribution modeling, and high-ROAS acquisition.",
    description:
      "We manage full-funnel paid search and social campaigns grounded in mathematical attribution, server-side Conversions API (CAPI) tracking, and scientific Conversion Rate Optimization (CRO).",
    bullets: [
      "Algorithmic Google Ads (Search, PMax) & Meta Ads management",
      "Server-side tracking (GTM Server Container, Meta CAPI)",
      "Conversion Rate Optimization (CRO) and multivariate A/B testing",
      "Looker Studio real-time executive attribution dashboards",
    ],
    slug: "digital-marketing",
    terminal: {
      command: "attribution-engine --compute --window=30d",
      runtime: "posthog_v1.14",
      outputs: [
        "[TRACK] Ingesting server-side CAPI event telemetry...",
        "[CAPI] Restored 100% conversion signal bypassing ad-blockers",
        "[CRO] Variant B conversion rate lifted by +28.4%",
        "[ROAS] Blended paid portfolio ROAS: 3.82x",
        "[CAC] Blended acquisition cost decreased by 42%",
      ],
    },
  },
  {
    id: "social-media-marketing",
    num: "06",
    title: "SOCIAL MEDIA MARKETING",
    headline: "Executive thought leadership, viral creative, and community growth.",
    description:
      "We turn social channels into qualified inbound deal flow. Founder positioning on LinkedIn and X, short-form video production on TikTok and Instagram, and high-authority industry content.",
    bullets: [
      "Founder & executive ghostwriting and personal brand scaling",
      "Short-form vertical video production (Reels, TikTok, Shorts)",
      "Technical infographics, teardowns, and carousel deck design",
      "Active community management, social listening, and outbound nurturing",
    ],
    slug: "social-media-marketing",
    terminal: {
      command: "content-distributor --channels=all --batch",
      runtime: "social_v2.4",
      outputs: [
        "[PLAN] 24 multi-format creative assets scheduled",
        "[LINKEDIN] Founder post reached 142k verified impressions",
        "[TIKTOK] Short-form video passed algorithm viral threshold",
        "[INBOUND] Generated 38 qualified B2B enterprise leads",
        "[GROWTH] Organic community follower velocity: +320% MoM",
      ],
    },
  },
];

export function ServicesListSection() {
  return (
    <div className="w-full">
      {SERVICES_DETAILS.map((svc) => (
        <section
          key={svc.id}
          id={svc.id}
          className="w-full px-6 sm:px-12 lg:px-[8vw] py-[100px] border-b border-[#1A1A1A] last:border-b-0"
        >
          {/* Section Label */}
          <div className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#C8FF57] mb-8">
            {"//"} {svc.num} / {svc.title}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            {/* Left Column (7 cols) */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <h2 className="text-[32px] sm:text-[40px] font-light text-[#F0EDE8] leading-tight mb-6 font-sans">
                {svc.headline}
              </h2>
              <p className="text-[16px] text-[#888888] leading-relaxed mb-8 font-normal">
                {svc.description}
              </p>

              {/* Bullet List with Left Accent */}
              <div className="w-full space-y-3 mb-10">
                {svc.bullets.map((bullet, bIdx) => (
                  <div key={bIdx} className="border-l border-[#C8FF57] pl-4 py-0.5">
                    <span className="text-[15px] text-[#F0EDE8]">{bullet}</span>
                  </div>
                ))}
              </div>

              {/* Button */}
              <Link
                className="inline-flex items-center justify-center font-mono text-[12px] uppercase tracking-wider text-[#F0EDE8] border border-[#333333] px-6 py-3 bg-transparent hover:border-[#C8FF57] hover:text-[#C8FF57] transition-colors select-none"
                href={`/services/${svc.slug}`}
              >
                Explore discipline specification &rarr;
              </Link>
            </div>

            {/* Right Column (5 cols): Terminal Window */}
            <div className="lg:col-span-5 w-full bg-[#141414] border border-[#222222] p-5 shadow-[4px_4px_0px_0px_#000000]">
              {/* Terminal Header */}
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#1E1E1E]">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 bg-[#FF5F56] inline-block" />
                  <span className="w-2.5 h-2.5 bg-[#FFBD2E] inline-block" />
                  <span className="w-2.5 h-2.5 bg-[#27C93F] inline-block" />
                </div>
                <span className="font-mono text-[12px] text-[#666666] tracking-wider">codedway — telemetry</span>
                <span className="font-mono text-[11px] text-[#333333]">{svc.terminal.runtime}</span>
              </div>

              {/* Terminal Body */}
              <div className="font-mono text-[12px] leading-[22px] overflow-x-auto text-[#888888] space-y-1">
                <div className="text-[#F0EDE8] flex items-center gap-2">
                  <span className="text-[#C8FF57]">$</span>
                  <span>{svc.terminal.command}</span>
                </div>
                {svc.terminal.outputs.map((out, oIdx) => (
                  <div
                    key={oIdx}
                    className={out.startsWith("[PASS]") ? "text-[#C8FF57]" : out.startsWith("[STATUS]") || out.startsWith("[METRIC]") || out.startsWith("[ROAS]") || out.startsWith("[GROWTH]") ? "text-[#F0EDE8] font-bold" : "text-[#777777]"}
                  >
                    {out}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
