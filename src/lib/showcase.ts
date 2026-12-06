import type { WorkItem } from '@/components/studio/HomeSections'
import type { Project } from '@/payload-types'

const artPatterns = ['orbit', 'grid', 'wave', 'stack'] as const

function hueFor(text: string) {
  let hash = 0
  for (const char of text) hash = (hash * 31 + char.charCodeAt(0)) % 360
  return hash
}

/** Maps a published CMS case study onto the showcase card. Only verified outcomes are shown. */
export function projectToWorkItem(project: Project, index: number): WorkItem {
  return {
    slug: project.slug ?? String(project.id),
    href: `/work/${project.slug}`,
    title: project.title,
    client: project.client?.name || 'Client under NDA',
    sector: 'Case study',
    year: new Date(project.updatedAt).getFullYear().toString(),
    summary: project.summary,
    result: undefined,
    resultLabel: undefined,
    stack: [],
    art: { hue: hueFor(project.title), pattern: artPatterns[index % artPatterns.length] ?? 'orbit' },
  }
}
