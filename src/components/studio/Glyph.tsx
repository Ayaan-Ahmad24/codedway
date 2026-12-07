import {
  ArrowUpRight,
  Clock,
  Code2,
  Compass,
  FileText,
  GitPullRequest,
  Globe,
  Handshake,
  Mail,
  MessageCircle,
  Rocket,
  Users,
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

export type GlyphName =
  | NavigationIconName
  | 'chat'
  | 'clock'
  | 'file'
  | 'git'
  | 'globe'
  | 'handshake'
  | 'mail'
  | 'rocket'
  | 'users'

const glyphs: Record<GlyphName, LucideIcon> = {
  chat: MessageCircle,
  clock: Clock,
  file: FileText,
  git: GitPullRequest,
  globe: Globe,
  handshake: Handshake,
  mail: Mail,
  rocket: Rocket,
  users: Users,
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
export function Glyph({ className, name, size = 20 }: { className?: string; name: GlyphName; size?: number }) {
  const Icon = glyphs[name]
  return <Icon aria-hidden="true" className={className} focusable="false" size={size} strokeWidth={1.75} />
}
