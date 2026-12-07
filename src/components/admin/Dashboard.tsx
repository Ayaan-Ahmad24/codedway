import Link from 'next/link'
import type { CollectionSlug, ServerProps } from 'payload'

type Counted = {
  slug: CollectionSlug
  label: string
  hint: string
  drafts: boolean
}

const collections: Counted[] = [
  { slug: 'services', label: 'Services', hint: 'Service pages', drafts: true },
  { slug: 'projects', label: 'Projects', hint: 'Case studies', drafts: true },
  { slug: 'testimonials', label: 'Testimonials', hint: 'Client quotes', drafts: true },
  { slug: 'articles', label: 'Articles', hint: 'Insights', drafts: true },
  { slug: 'jobs', label: 'Jobs', hint: 'Open roles', drafts: true },
  { slug: 'media', label: 'Media', hint: 'Images and files', drafts: false },
]

const quickCreate: { slug: CollectionSlug; label: string }[] = [
  { slug: 'articles', label: 'Write an article' },
  { slug: 'projects', label: 'Add a case study' },
  { slug: 'testimonials', label: 'Add a quote' },
  { slug: 'jobs', label: 'Post a job' },
  { slug: 'media', label: 'Upload media' },
]

const statusLabels: Record<string, string> = {
  'in-progress': 'In progress',
  new: 'New',
  resolved: 'Resolved',
}

function greeting(now: Date) {
  const hour = Number(new Intl.DateTimeFormat('en-GB', { hour: 'numeric', hour12: false, timeZone: 'Asia/Karachi' }).format(now))
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function displayName(email?: string | null) {
  if (!email) return 'there'
  const local = email.split('@')[0] ?? ''
  const word = local.split(/[._-]/)[0] ?? local
  return word ? word.charAt(0).toUpperCase() + word.slice(1) : 'there'
}

async function safeCount(promise: Promise<{ totalDocs: number }>) {
  try {
    return (await promise).totalDocs
  } catch {
    return null
  }
}

/** The CMS home: a greeting, publishing status per collection, the inquiry inbox and shortcuts. */
export async function AdminDashboard({ payload, user }: ServerProps) {
  const now = new Date()
  const stats = await Promise.all(
    collections.map(async (item) => {
      const total = await safeCount(payload.count({ collection: item.slug, overrideAccess: false, user }))
      const published = item.drafts
        ? await safeCount(
            payload.count({
              collection: item.slug,
              overrideAccess: false,
              user,
              where: { _status: { equals: 'published' } },
            }),
          )
        : null
      return { ...item, published, total }
    }),
  )

  let inquiries: { id: number | string; name: string; topic?: string | null; status?: string | null; submittedAt?: string | null }[] = []
  let newInquiries = 0
  try {
    const result = await payload.find({
      collection: 'inquiries',
      depth: 0,
      limit: 5,
      overrideAccess: false,
      sort: '-submittedAt',
      user,
    })
    inquiries = result.docs as typeof inquiries
    newInquiries = await payload
      .count({ collection: 'inquiries', overrideAccess: false, user, where: { status: { equals: 'new' } } })
      .then((value) => value.totalDocs)
  } catch {
    inquiries = []
  }

  const statBy = (slug: string) => stats.find((item) => item.slug === slug)
  const checklist = [
    { done: (statBy('services')?.published ?? 0) > 0, label: 'Publish your services', href: '/admin/collections/services' },
    { done: (statBy('projects')?.published ?? 0) > 0, label: 'Publish a first case study', href: '/admin/collections/projects' },
    { done: (statBy('testimonials')?.published ?? 0) > 0, label: 'Publish an approved client quote', href: '/admin/collections/testimonials' },
    { done: (statBy('articles')?.published ?? 0) > 0, label: 'Publish an article', href: '/admin/collections/articles' },
    { done: (statBy('media')?.total ?? 0) > 0, label: 'Upload brand and project images', href: '/admin/collections/media' },
  ]
  const doneCount = checklist.filter((item) => item.done).length

  return (
    <div className="cw-dash">
      <section className="cw-dash__hero">
        <div className="cw-dash__hero-copy">
          <p className="cw-dash__date">
            {new Intl.DateTimeFormat('en-GB', { dateStyle: 'full', timeZone: 'Asia/Karachi' }).format(now)}
          </p>
          <h1 className="cw-dash__title">
            {greeting(now)}, <span>{displayName(user?.email)}</span>.
          </h1>
          <p className="cw-dash__lede">
            {newInquiries > 0
              ? `${newInquiries} new ${newInquiries === 1 ? 'inquiry is' : 'inquiries are'} waiting for a reply.`
              : 'Your inbox is clear. A good moment to publish something.'}
          </p>
        </div>
        <div className="cw-dash__hero-actions">
          <a className="cw-btn cw-btn--lime" href="/" rel="noreferrer" target="_blank">
            View the site
          </a>
          <Link className="cw-btn cw-btn--ghost" href="/admin/globals/site-settings">
            Site settings
          </Link>
        </div>
        <span aria-hidden="true" className="cw-dash__orb" />
      </section>

      <section aria-labelledby="cw-stats" className="cw-dash__block">
        <h2 className="cw-dash__heading" id="cw-stats">
          Content
        </h2>
        <ul className="cw-stats">
          {stats.map((item, index) => (
            <li key={item.slug} style={{ '--i': index } as React.CSSProperties}>
              <Link className="cw-stat" href={`/admin/collections/${item.slug}`}>
                <span className="cw-stat__label">{item.label}</span>
                <span className="cw-stat__value">{item.total ?? '–'}</span>
                <span className="cw-stat__meta">
                  {item.drafts && item.total !== null
                    ? `${item.published ?? 0} published · ${Math.max(0, item.total - (item.published ?? 0))} draft`
                    : item.hint}
                </span>
                {item.drafts && item.total ? (
                  <span aria-hidden="true" className="cw-stat__bar">
                    <span style={{ transform: `scaleX(${(item.published ?? 0) / item.total})` }} />
                  </span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="cw-dash__split">
        <section aria-labelledby="cw-inbox" className="cw-dash__block cw-panel">
          <div className="cw-panel__head">
            <h2 className="cw-dash__heading" id="cw-inbox">
              Inbox
            </h2>
            <Link className="cw-link" href="/admin/collections/inquiries">
              All inquiries
            </Link>
          </div>
          {inquiries.length ? (
            <ul className="cw-inbox">
              {inquiries.map((item) => (
                <li key={item.id}>
                  <Link className="cw-inbox__row" href={`/admin/collections/inquiries/${item.id}`}>
                    <span className="cw-inbox__avatar" aria-hidden="true">
                      {item.name.charAt(0).toUpperCase()}
                    </span>
                    <span className="cw-inbox__who">
                      <strong>{item.name}</strong>
                      <span>{item.topic ?? 'General'}</span>
                    </span>
                    <span className={`cw-pill cw-pill--${item.status ?? 'new'}`}>{statusLabels[item.status ?? 'new'] ?? item.status}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="cw-empty">No inquiries yet. Messages from the contact form land here.</p>
          )}
        </section>

        <section aria-labelledby="cw-launch" className="cw-dash__block cw-panel">
          <div className="cw-panel__head">
            <h2 className="cw-dash__heading" id="cw-launch">
              Launch checklist
            </h2>
            <span className="cw-panel__count">
              {doneCount} of {checklist.length}
            </span>
          </div>
          <ul className="cw-check">
            {checklist.map((item) => (
              <li data-done={item.done ? 'true' : undefined} key={item.label}>
                <Link href={item.href}>
                  <span aria-hidden="true" className="cw-check__box" />
                  <span>{item.label}</span>
                  <span className="cw-sr">{item.done ? '(done)' : '(to do)'}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <section aria-labelledby="cw-create" className="cw-dash__block">
        <h2 className="cw-dash__heading" id="cw-create">
          Create
        </h2>
        <ul className="cw-create">
          {quickCreate.map((item) => (
            <li key={item.slug}>
              <Link className="cw-create__item" href={`/admin/collections/${item.slug}/create`}>
                <span aria-hidden="true" className="cw-create__plus">
                  +
                </span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <h2 className="cw-dash__heading cw-dash__heading--all">All collections</h2>
    </div>
  )
}
