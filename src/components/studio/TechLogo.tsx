import { Cloud, Sparkles } from 'lucide-react'
import {
  type SimpleIcon,
  siAnthropic,
  siExpo,
  siFigma,
  siFirebase,
  siFramer,
  siGithub,
  siGoogleanalytics,
  siLangchain,
  siNextdotjs,
  siNodedotjs,
  siPayloadcms,
  siPostgresql,
  siPython,
  siReact,
  siSentry,
  siShopify,
  siStripe,
  siSupabase,
  siTailwindcss,
  siTypescript,
  siVercel,
  siWoocommerce,
} from 'simple-icons'

const brandIcons: Record<string, SimpleIcon> = {
  Anthropic: siAnthropic,
  Expo: siExpo,
  Figma: siFigma,
  Firebase: siFirebase,
  Framer: siFramer,
  GitHub: siGithub,
  'Google Analytics': siGoogleanalytics,
  LangChain: siLangchain,
  'Next.js': siNextdotjs,
  'Node.js': siNodedotjs,
  'Payload CMS': siPayloadcms,
  PostgreSQL: siPostgresql,
  Python: siPython,
  React: siReact,
  'React Native': siReact,
  Sentry: siSentry,
  Shopify: siShopify,
  Stripe: siStripe,
  Supabase: siSupabase,
  'Tailwind CSS': siTailwindcss,
  TypeScript: siTypescript,
  Vercel: siVercel,
  WooCommerce: siWoocommerce,
}

/** A monochrome brand mark for a tool name (simple-icons), or a neutral icon when none is available. */
export function TechLogo({ name, size = 20 }: { name: string; size?: number }) {
  const icon = brandIcons[name]
  if (icon) {
    return (
      <svg aria-hidden="true" className="tech-logo" fill="currentColor" height={size} viewBox="0 0 24 24" width={size}>
        <path d={icon.path} />
      </svg>
    )
  }
  const Fallback = name === 'AWS' ? Cloud : Sparkles
  return <Fallback aria-hidden="true" className="tech-logo" size={size} strokeWidth={1.75} />
}

/** Tool chips with logos. Each chip lifts and turns lime on hover; they enter in a stagger. */
export function TechChips({ dark = false, items }: { dark?: boolean; items: readonly string[] }) {
  return (
    <ul className={dark ? 'tech-chips tech-chips--dark' : 'tech-chips'}>
      {items.map((item, index) => (
        <li key={item} style={{ '--i': index } as React.CSSProperties}>
          <span className="tech-chips__logo">
            <TechLogo name={item} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  )
}
