import {
  ArrowUpRight,
  Code2,
  Compass,
  Layers,
  LayoutDashboard,
  type LucideIcon,
  PenTool,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
} from 'lucide-react'

import type { NavigationIconName } from '@/config/navigation'

const glyphs: Record<NavigationIconName, LucideIcon> = {
  ai: Sparkles,
  'arrow-up-right': ArrowUpRight,
  care: ShieldCheck,
  code: Code2,
  commerce: ShoppingBag,
  compass: Compass,
  design: PenTool,
  layers: Layers,
  mobile: Smartphone,
  'pen-tool': PenTool,
  spark: Sparkles,
  web: LayoutDashboard,
}

/** A Lucide icon by the names the menus and service pages use. Decorative. */
export function Glyph({ className, name, size = 20 }: { className?: string; name: NavigationIconName; size?: number }) {
  const Icon = glyphs[name]
  return <Icon aria-hidden="true" className={className} focusable="false" size={size} strokeWidth={1.75} />
}
